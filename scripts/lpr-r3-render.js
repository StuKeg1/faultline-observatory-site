import { isDeepStrictEqual as equal } from "node:util";

// Source edits are confined to the trusted main module's literal record object.
// This small locator handles the corpus's quoted/unquoted keys, comments,
// compact layouts and nested arrays/objects; unfamiliar syntax stops safely.
// The caller imports the transformed module and verifies ALL semantic fields.
const require = (condition, message) => { if (!condition) throw new Error(message); };

function tokensOf(source) {
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const start = i;
    const c = source[i];
    if (/\s/.test(c)) { i++; continue; }
    if (source.startsWith("//", i)) {
      i = source.indexOf("\n", i);
      if (i < 0) break;
      continue;
    }
    if (source.startsWith("/*", i)) {
      const end = source.indexOf("*/", i + 2);
      require(end >= 0, "Unterminated record comment");
      i = end + 2;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      i++;
      while (i < source.length && source[i] !== c) {
        if (source[i] === "\\") i++;
        i++;
      }
      require(i < source.length, "Unterminated record string");
      i++;
    } else if (/[\w$]/.test(c)) {
      while (i < source.length && /[\w$]/.test(source[i])) i++;
    } else i++;
    tokens.push({ text: source.slice(start, i), start, end: i });
  }
  return tokens;
}

const pairs = { "{": "}", "[": "]", "(": ")" };
function valueEnd(tokens, start) {
  const first = tokens[start]?.text;
  require(first, "Missing record value");
  if (!Object.hasOwn(pairs, first)) {
    let i = start + 1;
    while (i < tokens.length && ![",", "}", "]"].includes(tokens[i].text)) i++;
    return i;
  }
  const stack = [pairs[first]];
  for (let i = start + 1; i < tokens.length; i++) {
    const t = tokens[i].text;
    if (Object.hasOwn(pairs, t)) stack.push(pairs[t]);
    else if (["}", "]", ")"].includes(t)) {
      require(stack.pop() === t, "Unbalanced record value");
      if (!stack.length) return i + 1;
    }
  }
  throw new Error("Unterminated record value");
}

function entries(tokens, start, object) {
  require(tokens[start]?.text === (object ? "{" : "["), "Expected literal record container");
  const ending = object ? "}" : "]";
  const result = [];
  let i = start + 1;
  while (tokens[i]?.text !== ending) {
    const begin = i;
    let key;
    if (object) {
      key = tokens[i].text;
      if (key.startsWith('"')) key = JSON.parse(key);
      else require(/^[A-Za-z_$][\w$]*$/.test(key), "Unsupported record property syntax");
      require(tokens[i + 1]?.text === ":", "Expected literal record property");
      i += 2;
    }
    const valueStart = i;
    i = valueEnd(tokens, i);
    const valueLast = i - 1;
    const comma = tokens[i]?.text === "," ? i++ : null;
    require(comma !== null || tokens[i]?.text === ending, "Missing record delimiter");
    result.push({ key, begin, valueStart, valueLast, comma });
  }
  return { entries: result, closing: i };
}

function property(container, key) {
  const matches = container.entries.filter(e => e.key === key);
  require(matches.length <= 1, "Duplicate record property: " + key);
  return matches[0];
}

function locate(source, recordId, instanceId) {
  const tokens = tokensOf(source);
  const symbol = recordId.replaceAll("-", "_");
  const starts = tokens.flatMap((t, i) => t.text === symbol && tokens[i - 1]?.text === "const" && tokens[i + 1]?.text === "=" && tokens[i + 2]?.text === "{" ? [i + 2] : []);
  require(starts.length === 1, "Cannot safely locate record literal");
  const top = entries(tokens, starts[0], true);
  const instances = property(top, "instances");
  require(instances, "Record instances missing");
  const array = entries(tokens, instances.valueStart, false);
  const matching = [];
  for (const e of array.entries) {
    const obj = entries(tokens, e.valueStart, true);
    const id = property(obj, "id");
    if (id && JSON.parse(tokens[id.valueStart].text) === instanceId) matching.push(obj);
  }
  require(matching.length === 1, "Cannot safely locate evidence " + instanceId);
  return { tokens, obj: matching[0] };
}

const splice = (source, start, end, value) => source.slice(0, start) + value + source.slice(end);
function replaceValue(source, tokens, e, value) {
  return splice(source, tokens[e.valueStart].start, tokens[e.valueLast].end, JSON.stringify(value));
}
function addEntry(source, tokens, container, index, encoded) {
  require(index >= 0 && index <= container.entries.length, "Invalid source insertion index");
  if (index < container.entries.length) {
    const at = tokens[container.entries[index].begin].start;
    return splice(source, at, at, encoded + ", ");
  }
  const last = container.entries.at(-1);
  // Insert before a trailing comma if present (it continues to be trailing).
  // Otherwise insert after the last value, before any closing-box comments.
  if (last) {
    const at = tokens[last.valueLast].end;
    return splice(source, at, at, ", " + encoded);
  }
  const at = tokens[container.closing].start;
  return splice(source, at, at, encoded);
}
function removeEntry(source, tokens, container, index) {
  const e = container.entries[index];
  require(e, "Missing entry to remove");
  if (e.comma !== null) return splice(source, tokens[e.begin].start, tokens[e.comma].end, "");
  const previous = container.entries[index - 1];
  if (previous) return splice(source, tokens[previous.comma].start, tokens[e.valueLast].end, "");
  return splice(source, tokens[e.begin].start, tokens[e.valueLast].end, "");
}

// Internal literal edits are derived from the accepted complete source lists;
// they are not proposals or audit identities. Unchanged neighbouring entries
// keep their original syntax whenever their relative order permits.
function editSourceEntry(source, recordId, c) {
  const { tokens, obj } = locate(source, recordId, c.instanceId);
  const field = c.sourceKind === "structured" ? "sources" : "sourceReference";
  const e = property(obj, field);
  if (!e) {
    require(c.operation === "add", "Missing source property");
    const value = field === "sources" ? [c.newValue] : c.newValue;
    return addEntry(source, tokens, obj, obj.entries.length, field + ": " + JSON.stringify(value));
  }
  if (field === "sourceReference") {
    if (c.operation === "remove") return removeEntry(source, tokens, obj, obj.entries.indexOf(e));
    require(c.operation === "replace", "SourceReference already exists");
    return replaceValue(source, tokens, e, c.newValue);
  }
  const array = entries(tokens, e.valueStart, false);
  if (c.operation === "add") return addEntry(source, tokens, array, c.index, JSON.stringify(c.newValue));
  if (c.operation === "replace") return replaceValue(source, tokens, array.entries[c.index], c.newValue);
  if (array.entries.length === 1) return removeEntry(source, tokens, obj, obj.entries.indexOf(e));
  return removeEntry(source, tokens, array, c.index);
}


export function editEvidence(source, recordId, c) {
  if (c.kind !== "source") {
    const { tokens, obj } = locate(source, recordId, c.instanceId);
    const field = c.kind === "description" ? "description" : "qualifiedEvent";
    const e = property(obj, field);
    require(e, "Missing " + field);
    return replaceValue(source, tokens, e, c.newValue);
  }
  let output = source;
  const before = c.oldValue;
  const after = c.newValue;
  const edit = (operation, sourceKind, index, newValue) => {
    output = editSourceEntry(output, recordId, { instanceId: c.instanceId, operation, sourceKind, index, newValue });
  };
  if (before.sourceReference !== after.sourceReference) {
    edit(before.sourceReference === null ? "add" : after.sourceReference === null ? "remove" : "replace",
      "sourceReference", null, after.sourceReference);
  }
  const work = [...before.sources];
  for (const [index, desired] of after.sources.entries()) {
    if (equal(work[index], desired)) continue;
    // Replace a current entry only if no remaining target needs it.
    if (index < work.length && !after.sources.slice(index).some(v => equal(v, work[index]))) {
      edit("replace", "structured", index, desired);
      work[index] = desired;
    } else {
      edit("add", "structured", index, desired);
      work.splice(index, 0, desired);
    }
  }
  while (work.length > after.sources.length) {
    edit("remove", "structured", work.length - 1, null);
    work.pop();
  }
  require(equal(work, after.sources), "Complete source list rendering mismatch");
  return output;
}
