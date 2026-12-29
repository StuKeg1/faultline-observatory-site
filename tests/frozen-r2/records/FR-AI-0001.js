/**
 * FR-AI-0001 — LLM Multi-Step Reasoning — Generalisation Beyond Training
 * Programme: PROG-AI
 * Converted from HTML record by convert-records.js
 *
 * Constitutional rules:
 * - assessments[] is append-only; currentAssessment is DERIVED, never stored here
 * - mutationLog[] is append-only, newest first
 * - Transition Feed is DERIVED from assessments where pressureState changed
 *
 * RELEASE-004 (Trial 001 Corpus Update, 2026-06-27): INST-006 and ASSESSMENT-002
 * added. Sourced from direct web verification during Trial 001, not recovered
 * from the original 2026-06-16 generation (unrecoverable — see TRIAL-001-OUT).
 */

export const FR_AI_0001 = {
  id: "FR-AI-0001",
  programme: "PROG-AI",
  lastProvenanceReview: "2026-11-30",
  provenanceReviewId: "LPR-001-D93",
  provenanceOutcome: "verified",
  provenanceRepairStatus: "not_required",

  claim: {
    statement: "Large language models can perform multi-step reasoning that generalises beyond memorised training examples.",
    shortLabel: "LLM Multi-Step Reasoning — Generalisation Beyond Training",
    openedDate: "2024-01-15",
  },

  instances: [
    {
      id: "IN-001",
      qualifiedEvent: "Chain-of-thought prompting — Wei et al. (Google Brain)",
      description: "Wei et al. (2022, NeurIPS) demonstrate that prompting large language models with intermediate reasoning steps (\"chain-of-thought\") substantially improves performance on arithmetic, commonsense, and symbolic reasoning benchmarks. On GSM8K, PaLM 540B improves from 17.9% accuracy under standard prompting to 58.1% with chain-of-thought prompting. The paper presents this as evidence that chain-of-thought can elicit multi-step reasoning in sufficiently large language models. The benchmark result does not by itself resolve whether the underlying capability generalises beyond memorised or structurally familiar training examples.",
      vectors: ["partial--memorisation-dispute"],
      date: "2022",
      sources: [
        {
          citation: "Wei, J. et al. (2022), Chain-of-Thought Prompting Elicits Reasoning in Large Language Models, NeurIPS 2022.",
          url: "https://arxiv.org/abs/2201.11903",
          locator: "GSM8K results for PaLM 540B",
        },
      ],
    },
    {
      id: "IN-002",
      qualifiedEvent: "GSM-IC — irrelevant-context robustness evaluation",
      description: "Shi et al. (2023) introduce GSM-IC, a variant of grade-school mathematics problems that adds irrelevant information to the problem description while preserving the underlying arithmetic task. They find that large-language-model problem-solving accuracy can decrease dramatically when irrelevant context is included, and test mitigation approaches including self-consistency and explicit instructions to ignore irrelevant information. The result is direct evidence of distractibility under a bounded distribution shift; it does not establish that all surface-form changes produce the same degradation or by itself distinguish lack of abstract generalisation from other robustness failures.",
      vectors: ["contesting"],
      date: "2022–23",
      sources: [
        {
          citation: "Shi, F. et al. (2023), Large Language Models Can Be Easily Distracted by Irrelevant Context, arXiv:2302.00093.",
          url: "https://arxiv.org/abs/2302.00093",
          locator: "GSM-IC dataset and evaluation results",
        },
      ],
    },
    {
      id: "IN-003",
      evidenceStatus: {"kind": "unverified", "reviewId": "LPR-001-D33", "mutationId": "M-012"},
      qualifiedEvent: "GPT-4 on 2023 competition-math problems — unattributed legacy report",
      description: "The earlier record asserted that independent evaluators tested GPT-4 on IMO 2023 and AIME 2023 problems published after its training cutoff and found it solved a non-trivial fraction. The intended evaluations, exact problems, scoring result, and basis for the attribution to researchers at MIT and elsewhere could not be identified from available sources. This is retained as an unverified legacy report, not as attributable evidence that GPT-4 solved post-cutoff problems. Without a traceable source, the claimed novelty and training-contamination status cannot be assessed.",
      vectors: ["partial--legacy-report-unverified"],
      date: "2023",
    },
    {
      id: "IN-004",
      qualifiedEvent: "Compositional generalisation limits — Dziri et al.",
      description: "Dziri et al. (2023, NeurIPS) investigate transformer limits across three representative compositional tasks: multi-digit multiplication, logic-grid puzzles, and a classic dynamic-programming problem. They formulate these tasks as computation graphs, decompose them into intermediate sub-procedures, and report empirical results consistent with models reducing multi-step compositional reasoning to linearized subgraph matching rather than developing systematic problem-solving skills. Their theoretical analysis further shows how autoregressive-generation performance can rapidly decay as task complexity increases. This is strong contesting evidence about systematic compositional generalisation, but it is bounded to the studied task families and does not establish a universal inability to generalise.",
      vectors: ["contesting"],
      date: "2023",
      sources: [
        {
          citation: "Dziri, N. et al. (2023), Faith and Fate: Limits of Transformers on Compositionality, NeurIPS 2023, arXiv:2305.18654.",
          url: "https://arxiv.org/abs/2305.18654",
          locator: "Compositional tasks; empirical findings; theoretical analysis",
        },
      ],
    },
    {
      id: "IN-005",
      qualifiedEvent: "OpenAI o3-preview — ARC-AGI-1 generalisation benchmark",
      description: "ARC Prize reports that OpenAI's December 2024 o3-preview system scored 75.7% on the ARC-AGI-1 Semi-Private Evaluation set under the public-leaderboard compute limit and 87.5% in a low-efficiency configuration using 1,024 samples and roughly 172 times the compute. ARC Prize also reports that OpenAI trained the tested o3-preview system on 75% of the ARC-AGI-1 Public Training set and had not disclosed enough detail to determine how much of the result was attributable to that exposure. The result remains strong supportive evidence of adaptation to novel ARC tasks, but the 87.5% figure should not be read as an efficiency-neutral or contamination-free measure of generalisation. Whether the system's test-time search and extended reasoning constitute a qualitatively different general mechanism remains unresolved.",
      vectors: ["supportive--strongest-instance-to-date"],
      date: "2024",
      sources: [
        {
          citation: "ARC Prize, ‘OpenAI o3 Breakthrough High Score on ARC-AGI-Pub’ (20 Dec 2024)",
          url: "https://arcprize.org/blog/oai-o3-pub-breakthrough",
          locator: "OpenAI o3 ARC-AGI Results; note on training exposure and compute",
        },
      ],
    },
    {
      id: "IN-006",
      qualifiedEvent: "Reasoning-trace faithfulness — evidence that chain-of-thought can diverge from answer-producing computation",
      description: "Studies of chain-of-thought faithfulness identify cases where a stated reasoning trace fails to reflect computation used to produce an answer. Chen et al. (2025) and Arcuschin et al. (2025) examine contemporary reasoning models, while Lanham et al. (2023) and Turpin et al. (2023) provide earlier behavioral evaluations of chain-of-thought faithfulness. Lindsey et al. (2025) use mechanistic interpretability to identify cases in Claude 3.5 Haiku where answer-relevant information is read directly from the prompt rather than from preceding chain-of-thought text. Together, this work establishes faithfulness as a separate issue when interpreting reasoning traces. Only Lindsey et al. is mechanistic-interpretability research, and these studies do not resolve whether o1/o3-class models implement a qualitatively different reasoning mechanism or scaled pattern matching. The evidence informs OQ-002 without deciding either mechanism hypothesis, and adds faithfulness as a distinct axis alongside contamination (RM-001) and distribution-shift sensitivity (RM-002).",
      vectors: ["contesting--mechanism-disclosed-partially-decoupled-from-verbalised-reasoning"],
      date: "2023–25",
      sources: [
        {
          citation: "Chen et al., ‘Reasoning Models Don't Always Say What They Think’ (Anthropic, 2025)",
          url: "https://www.anthropic.com/research/reasoning-models-dont-say-think",
        },
        {
          citation: "Arcuschin et al., ‘Chain-of-Thought Reasoning In The Wild Is Not Always Faithful’ (2025)",
          url: "https://arxiv.org/abs/2503.08679",
        },
        {
          citation: "Lanham et al., ‘Measuring Faithfulness in Chain-of-Thought Reasoning’ (2023)",
          url: "https://arxiv.org/abs/2307.13702",
        },
        {
          citation: "Turpin et al., ‘Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting’ (NeurIPS 2023)",
          url: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/ed3fea9033a80fea1376299fa7863f4a-Abstract.html",
          doi: "10.52202/075280-3275",
        },
        {
          citation: "Lindsey et al., ‘On the Biology of a Large Language Model’ (Transformer Circuits, 2025)",
          url: "https://transformer-circuits.pub/2025/attribution-graphs/biology.html",
          locator: "Chain-of-thought Faithfulness",
        },
      ],
    },
    {
      id: "IN-007",
      qualifiedEvent: "OpenAI-reported gold-medal-level performance at IMO 2025",
      description: "OpenAI reported on 20 February 2026 that, in July 2025, a general-purpose reasoning model achieved gold-medal-level performance on the International Mathematical Olympiad, scoring 35/42. The official IMO 2025 results set the gold-medal threshold at 35 points. This is bounded supportive evidence of high performance on competition-style mathematics as reported by OpenAI. The sources recorded here do not independently validate a model score or provide enough evaluation detail to assess model identity, training exposure, inference and compute conditions, or scoring and independent grading. The result therefore does not by itself establish generalisation beyond memorised examples or resolve the record's class-level claim.",
      vectors: ["supportive--bounded-competition-math-performance"],
      date: "2025",
      sources: [
        {
          citation: "OpenAI, ‘Our First Proof submissions’ (20 February 2026), reporting July 2025 IMO performance of 35/42 by a general-purpose reasoning model.",
          url: "https://openai.com/index/first-proof-submissions/",
          locator: "Paragraph beginning ‘This work builds on earlier results’; links to OpenAI’s original July 2025 announcement",
        },
        {
          citation: "International Mathematical Olympiad, ‘IMO 2025 — Results’ (2025).",
          url: "https://www.imo-official.org/editions/2025/",
          locator: "Awards: gold medals at scores of 35 points or more",
        },
      ],
    }
  ],

  assessments: [
    // APPEND-ONLY. Do not modify existing entries.
    {
      id: "AS-001",
      date: "2024-01-15",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "The evidence trail shows a claim under genuine escalating pressure. Early evidence (INST-001 through INST-004) produced a contested picture: demonstrations of multi-step performance on established benchmarks were met with systematic evidence that performance degraded under surface modification and compositional novelty, suggesting distribution-matching rather than generalised reasoning. That picture was the dominant assessment context through 2023. INST-005 materially shifts the evidentiary state. o3's 87.5% score on ARC-AGI (INST-005) — a benchmark specifically constructed to resist memorisation — is the strongest single result yet for genuine generalisation, and the transition from contested to ESCALATING reflects that shift. The claim is not yet confirmed: whether the extended chain-of-thought mechanism underlying o3's performance constitutes genuine step-by-step reasoning or a more sophisticated pattern-matching process remains unresolved (OQ-002), and the benchmark contamination and distribution-shift concerns documented in earlier instances (RM-001, RM-002) have not been retested against the new architecture.",
      assessorNote: null,
      sources: [
        {
          citation: "Chen et al., ‘Reasoning Models Don't Always Say What They Think’ (Anthropic, 2025)",
          url: "https://www.anthropic.com/research/reasoning-models-dont-say-think",
        },
        {
          citation: "Arcuschin et al., ‘Chain-of-Thought Reasoning In The Wild Is Not Always Faithful’ (2025)",
          url: "https://arxiv.org/abs/2503.08679",
        },
        {
          citation: "Lanham et al., ‘Measuring Faithfulness in Chain-of-Thought Reasoning’ (2023)",
          url: "https://arxiv.org/abs/2307.13702",
        },
        {
          citation: "Turpin et al., ‘Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting’ (NeurIPS 2023)",
          url: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/ed3fea9033a80fea1376299fa7863f4a-Abstract.html",
          doi: "10.52202/075280-3275",
        },
        {
          citation: "Lindsey et al., ‘On the Biology of a Large Language Model’ (Transformer Circuits, 2025)",
          url: "https://transformer-circuits.pub/2025/attribution-graphs/biology.html",
          locator: "Chain-of-thought Faithfulness",
        },
      ],
    },
    {
      id: "AS-002",
      date: "2026-06-27",
      pressureState: "escalating",
      verificationStage: "VS-03",
      summary: "INST-006 sustains the ESCALATING state from AS-001 while materially sharpening OQ-002 rather than closing it. The disclosure that chain-of-thought traces are frequently unfaithful — not reliably reflecting the computation that produced an answer — means o1/o3-class performance (INST-005) cannot be straightforwardly read as evidence of the reasoning process its own output narrates. This cuts against treating AT-001's mechanism candidate as settled in either direction: a model could be performing genuine multi-step computation that its verbalised trace merely fails to describe accurately, or could be pattern-matching while its trace fabricates a plausible reasoning narrative — the faithfulness literature establishes that both are observed, without yet establishing which dominates for any specific frontier system. The claim's evidentiary picture therefore escalates in complexity: BN-001's undefined generalisation threshold is now joined by an analogous undefined-faithfulness threshold, and OQ-002 should be read going forward as two distinct questions (does the model generalise; does its chain-of-thought narrate that generalisation faithfully) rather than one. Verification stage advances to VS-03 (Audit): a substantial, multi-author, partly first-party (Anthropic) literature has now subjected the mechanism itself to direct scrutiny — the first such audit-stage evidence this record has logged.",
      assessorNote: "Sources: Chen et al., 'Reasoning Models Don't Always Say What They Think' (Anthropic, 2025); Arcuschin et al., arXiv:2503.08679 (2025); Lanham et al., arXiv:2307.13702 (2023); Turpin et al. (NeurIPS 2023); Lindsey et al. (2025, mechanistic circuit analysis). Verified directly via web search during RELEASE-004 / TRIAL-001, 2026-06-27.",
    },
    {
      "id": "AS-003",
      "date": "2026-10-12",
      "pressureState": "escalating",
      "verificationStage": "VS-03",
      "summary": "IN-007 adds bounded supportive evidence of competition-mathematics performance: OpenAI retrospectively reports 35/42 at IMO 2025, matching the official gold-medal threshold. The official threshold does not independently validate the model's score. The admitted sources leave model identity, training exposure, inference conditions and independent grading insufficiently specified to establish generalisation beyond memorised examples. The corrected record also treats IN-003 as an unverified legacy report and distinguishes behavioural trace-faithfulness studies from the mechanistic analysis in IN-006. Faithfulness and generalisation remain separate questions: an unfaithful trace does not establish failure to generalise, and a high score does not establish the computation responsible. The current balance remains ESCALATING / VS-03: substantial capability evidence and direct scrutiny coexist with unresolved contamination, distribution-shift, mechanism and class-versus-system boundaries. IN-007 strengthens the performance strand without closing OQ-001 through OQ-005 or warranting a verification-stage change.",
      "assessorNote": "Reassessment of evidence admitted since AS-002, specifically IN-007 admitted 2026-09-29, against the complete corrected record. Primary sources checked 2026-10-12: OpenAI's retrospective report and official IMO 2025 threshold. This assesses the admitted IMO result only; it does not admit First Proof results or later capability reports. Same-state reaffirmation; historical assessments and all evidence retained.",
      "sources": [
        {
          "citation": "OpenAI, Our First Proof submissions (20 February 2026), retrospective IMO 2025 statement.",
          "url": "https://openai.com/index/first-proof-submissions/",
          "locator": "Paragraph reporting July 2025 performance of 35/42"
        },
        {
          "citation": "International Mathematical Olympiad, IMO 2025 results.",
          "url": "https://www.imo-official.org/editions/2025/",
          "locator": "Gold-medal threshold of 35 points"
        }
      ]
    }
  ],

  mechanisms: [
    {
      id: "RM-001",
      type: "RESISTANCE MECHANISM",
      description: "Benchmark contamination. For closed models, the content of training data is not publicly disclosed. Every benchmark performance result for a closed model carries an unresolvable uncertainty about whether the model encountered near-identical instances during training. This is a structural resistance mechanism: positive evidence on any established benchmark is always partially contestable on contamination grounds. The mechanism weakens as purpose-built anti-contamination benchmarks (ARC-AGI, FrontierMath) accumulate results, but is not eliminable for closed systems.",
    },
    {
      id: "RM-002",
      type: "RESISTANCE MECHANISM",
      description: "Distribution shift sensitivity. Performance on reasoning benchmarks consistently degrades under surface-level modifications that preserve logical structure. This is evidence that model performance tracks training distribution proximity rather than abstract reasoning rules. The mechanism has been robustly documented across multiple models and benchmark families (INST-002, INST-004). Its significance is contested — human performance also degrades under unfamiliar presentation — but it has not been refuted as a characterisation of current model behaviour.",
    },
    {
      id: "BN-001",
      type: "BOTTLENECK",
      description: "Generalisation threshold is undefined. The claim requires that reasoning \"generalises beyond memorised training examples\" but no agreed standard specifies what degree of generalisation is sufficient, what comparison class defines memorisation, or what problem distribution constitutes \"beyond training.\" Different researchers apply different implicit thresholds, producing genuine disagreement from shared evidence. This bottleneck differs from BN-001 in FR-QE-0002: it is not a domain scope ambiguity but a threshold ambiguity within a single domain. It is not resolvable by further evidence alone; it requires definitional consensus that does not currently exist.",
    },
  ],

  lineage: {
    items: [
    { year: "2017–20", text: "Transformer architecture and scaling. Attention Is All You Need (Vaswani et al. 2017) and subsequent GPT series establish that language models trained at scale exhibit surprising task performance without task-specific training. The implicit precursor claim — that scaling produces generalisation — circulates without rigorous evaluation methodology." },
    { year: "2020", text: "GPT-3 few-shot performance. Brown et al. demonstrate GPT-3 performing tasks from few examples with no weight updates. \"In-context learning\" emerges as a candidate mechanism. The claim that this constitutes reasoning rather than pattern completion begins to be formally debated." },
    { year: "2022", text: "Emergent abilities and chain-of-thought. Wei et al. (2022a, 2022b) publish simultaneously on emergent abilities at scale and chain-of-thought prompting. Both papers assert capability thresholds crossed at sufficient scale. \"Reasoning\" enters the technical literature as a claimed capability. Immediate debate about whether emergence is a measurement artefact (Schaeffer et al. 2023)." },
    { year: "2023", text: "Systematic challenge to generalisation claims. Multiple groups publish evidence that LLM reasoning performance is brittle under distribution shift. Dziri et al. \"Faith and Fate\" argues that transformers are fundamentally limited in compositional generalisation by their computational structure. Claim enters a contested period." },
    { year: "2024", text: "ARC-AGI and o3. OpenAI o3 achieves 87.5% on ARC-AGI. The benchmark was designed by François Chollet specifically to test generalisation resistant to memorisation. Result is widely cited as the strongest evidence to date that the capability claim has substance. The claim's pressure state moves to active escalation." },
    { year: "2025–26", text: "Chain-of-thought faithfulness literature. Anthropic and independent researchers publish substantial evidence that verbalised chain-of-thought frequently does not reflect the computation actually producing a model's answer. OQ-002 is sharpened into two distinct questions rather than resolved." }
    ],
    relatedRecords: [],
  },

  openQuestions: [
    {
      id: "OQ-001",
      question: "Does ARC-AGI performance at 87.5% constitute sufficient evidence to confirm the claim, or does confirmation require performance across a wider distribution of anti-contamination benchmarks, including those not yet constructed?",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-002",
      question: "Does the o1/o3-class computation support generalisation beyond memorised or structurally familiar training examples, and what mechanism accounts for that performance? Separately, does its verbalised chain-of-thought faithfully describe the computation producing its answers? AS-002 and IN-006 require these questions to be distinguished: an unfaithful trace does not by itself establish failure to generalise, while a faithful trace does not by itself establish generalisation or decide between the mechanism hypotheses.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-003",
      question: "Does the distribution shift sensitivity documented in INST-002 persist in o1/o3-class models? If it does, the claim must be scoped to specific problem classes rather than stated at the class level.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-004",
      question: "Can an agreed operational definition of \"generalisation\" be established that is acceptable to both the capability-affirming and capability-contesting research communities? Without this, BN-001 cannot be closed regardless of further evidence.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-005",
      question: "Is this a class-level claim or a system-level claim? The record tracks LLMs as a category, but the strongest positive evidence is from a specific architecture (o1/o3). If the generalisation mechanism is specific to the extended chain-of-thought training regime, the claim as stated may be too broad.",
      raisedDate: "2024-01-15",
    }
  ],

  mutationLog: [
    { id: "M-020", date: "2026-11-30", field: "provenance_review", from: "LPR-001-D61", to: "LPR-001-D93", note: "Third-cycle bounded provenance review across seven existing instances. IN-001, IN-002, IN-004, IN-005, IN-006 and IN-007 retain source-backed attributions checked against original author, publisher or organiser material; IN-003 remains explicitly unverified legacy material without attributable provenance and is not treated as verified evidence. No new sources added, no material discrepancy established, and no new evidence admitted. Claim limits on benchmark contamination, compute, chain-of-thought faithfulness and independently unvalidated IMO model scoring remain intact. Pressure State ESCALATING and Verification Stage VS-03 unchanged. Governed outcome verified / not_required; existing IN-003 unverified evidence status preserved." },
    { id: "M-019", date: "2026-10-25", field: "provenance_review", from: "LPR-001-D33", to: "LPR-001-D61", note: "Second-cycle Legacy Provenance Review completed as PASS across all seven existing evidence instances. IN-001, IN-002, IN-004, IN-005, IN-006 and IN-007 were re-verified against their recorded sources; IN-003 remains explicitly and correctly retained as an unverifiable legacy report rather than attributable evidence. Existing structured provenance is sufficient; no source was guessed and no routine enrichment was required. No new factual, interpretive, attribution or verification-stage discrepancy was identified. Potential later reasoning-capability reports encountered during source checking were not admitted through LPR-001 and do not alter this provenance closure. Canonical outcome verified / not_required; Pressure State and Verification Stage unchanged." },
    {"id":"M-018","date":"2026-10-24","field":"editorial_correction","from":"AT-001 — Extended chain-of-thought as mechanism candidate","to":"RETIRED — substantive question retained in OQ-002 / BN-001 / governed assessments","note":"Operator-authorised bounded redundancy retirement following FR-AI-0001 AT-001 Redundancy Review. Remove current AT-001 because it duplicates the governed generalisation/mechanism question already carried by OQ-002, BN-001 and assessments. No new evidence, reassessment, claim change, Pressure State change, Verification Stage change or historical assessment rewrite. Historical references to AT-001 remain append-only history. Receipt: docs/reviews/FR-AI-0001-AT-001-RETIREMENT-2026-10-24.json."},
    {"id": "M-017", "date": "2026-10-19", "field": "reference_corrected", "from": "Existing source-review limitation not fully exposed in evidence-list status", "to": "Explicit reviewed evidence status on IN-003", "note": "Operator-authorised corpus reading audit Batch 3 / R02. Render the existing entry-level review disposition from explicit status metadata linked to its retained review and mutation. A withdrawn attribution is not a retracted publication; missing sources and Partial polarity do not automatically determine status. Preserve all original titles, descriptions, citations, counts, assessments, review markers and prior mutations. No substitute source, new evidence or reassessment. Receipt: docs/reviews/EVIDENCE-STATUS-BATCH-3-2026-10-19.md."},
    {"id":"M-016","date":"2026-10-19","field":"reference_corrected","from":"Generic historical assessment targets retained without structured links","to":"Reviewed associations: M-007 → AS-002","note":"Operator-approved bounded metadata correction. Add source-backed associations in assessmentMutationReferences.js; preserve all original mutations, dates, assessments and current stage/state. This is not a new assessment or evidence admission. Receipt: docs/reviews/LEGACY-ASSESSMENT-REFERENCE-CORRECTION-2026-10-19.md."},
    {"id": "M-015", "date": "2026-10-12", "field": "assessment_issued", "from": "AS-002", "to": "AS-003", "note": "Operator-authorised evidence-gap reassessment considers IN-007 admitted 2026-09-29. AS-003 appended at ESCALATING / VS-03; current posture reaffirmed. No prior assessment, claim, evidence, mechanism, lineage, open question or provenance-review metadata changed. Review receipt: docs/reviews/EVIDENCE-GAP-REASSESSMENT-2026-10-12.md."},
    {
      "id": "M-014",
      "date": "2026-10-08",
      "field": "reference_corrected",
      "from": "Investigated clarification candidate and misnamed mechanistic-study model",
      "to": "Bounded wording aligned with source limits and existing assessment",
      "note": "Editorial Correction (GP-001), investigated clarification repair: openQuestions.1.question, instances.5.description corrected after source checks. IN-006 changes only Claude 3.5 Sonnet to Claude 3.5 Haiku; no other instance wording or provenance changed. No new evidence, reassessment, claim-scope change or provenance-cycle completion. Claims, assessment histories/current judgments, status, question IDs and raised dates, review metadata and prior mutation entries preserved. Previous values and source basis: docs/reviews/MCP-CLARIFICATION-REPAIR-2026-10-08.json."
    },
    { id: "M-013", date: "2026-09-29", field: "instances_appended", from: "—", to: "IN-007", note: "Normal Record Review, retrospective route authorized by operator. Added OpenAI-reported IMO 2025 gold-medal-level performance as bounded supportive evidence, with first-party retrospective reporting and official IMO gold threshold provenance. Limitations on independent score validation and evaluation detail are explicit. Claim, historical assessments, current ESCALATING / VS-03 state, mechanisms and open questions unchanged." },
    { id: "M-012", date: "2026-09-29", field: "provenance_repair", from: "LPR-001-D33 pending", to: "LPR-001-D33 completed", note: "Operator-approved bounded correction completed. IN-003 now labels the unattributed GPT-4/IMO/AIME account as an unverified legacy report and no longer presents it as supportive evidence; no source was inferred. IN-006 now distinguishes behavioral chain-of-thought faithfulness studies from Lindsey et al.'s mechanistic-interpretability analysis, narrows the evidence's relation to OQ-002, and reflects the 2023–25 source chronology. Existing structured sources remain. Historical assessments, pressure state ESCALATING, verification stage VS-03, mechanisms, lineage and open questions remain unchanged. No new evidence was admitted." },
    // APPEND-ONLY. Newest first.
    {"id":"M-011","date":"2026-09-06","field":"description_restored","from":"Legacy ingestion cutoffs: mechanisms:RM-001, mechanisms:RM-002, mechanisms:BN-001, mechanisms:AT-001, lineage:2017–20, lineage:2022, lineage:2023, lineage:2024","to":"Source-restored complete descriptions","note":"Editorial Correction (GP-001), RENDER-PILOT-001 content restoration: restored RM-001, RM-002, BN-001, AT-001; lineage 2017–20, 2022, 2023, 2024 from FR_AI_0001_LLM_reasoning_generalisation.html (Drive file 1P9qpi6wq4V6nyn4ZpgqiYiz-cVrl9pIq). Each damaged value was a verified prefix of the recovered source after the existing FR-MF to FR-AM identifier migration. Restored the omitted remainder using the original converter text normalization; no inferred completion. Existing later corrections retained. Restoration recovers historical wording and does not reaffirm it as the current assessment. Assessments, evidence instances, open questions, claim, status and rendering eligibility unchanged. Source hashes and field receipt: docs/reviews/render-pilot-content-restoration.json; current-assessment compatibility review: docs/reviews/RENDER-PILOT-001-CONTENT-RESTORATION.md."},
    { id: "M-010", date: "2026-08-31", field: "provenance_review_completed", from: "—", to: "LPR-001-D02", note: "Legacy provenance review completed. IN-001, IN-002, IN-004 and IN-005 corrected for source fidelity and enriched with structured sources[]; IN-003 remains deliberately unenriched because its intended source could not be confidently established. No assessment or evidence-state change." },
    { id: "M-009", date: "2026-08-29", field: "provenance_enriched", from: "—", to: "PROVENANCE-ENRICHED", note: "PA-002 Provenance Enrichment: structured sources[] added to IN-005 and IN-006; evidentiary prose and assessment unchanged." },
    { id: "M-008", date: "2026-07-09", field: "description_reordered", from: "—", to: "DESCRIPTION-REORDERED", note: "Editorial Correction (GP-001): IN-006 description reordered per EP-001 — existing closing synthesis sentence moved to opening, no wording added or removed." },
    { id: "M-007", date: "2026-06-27", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "ASSESSMENT-002 issued. Pressure state: ESCALATING (sustained). Triggering instance: INST-006. Part of RELEASE-004 / TRIAL-001." },
    { id: "M-006", date: "2026-06-27", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "INST-006 added (chain-of-thought faithfulness research; OQ-002 sharpened, not closed)." },
    { id: "M-005", date: "2024-01-15", field: "mechanisms_recorded", from: "—", to: "MECHANISMS-RECORDED", note: "RM-001, RM-002 (Resistance); BN-001 (Bottleneck); AT-001 (Attractor) added." },
    { id: "M-004", date: "2024-01-15", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "ASSESSMENT-001 issued. Pressure state: ESCALATING. Triggering instance: INST-005." },
    { id: "M-003", date: "2024-01-15", field: "scope_note_added", from: "—", to: "SCOPE-NOTE-ADDED", note: "Class-level claim notice added. Definitional dispute recorded as property of frontier." },
    { id: "M-002", date: "2024-01-15", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "INST-001 through INST-005 added." },
    { id: "M-001", date: "2024-01-15", field: "record_created", from: "—", to: "RECORD-CREATED", note: "FR-AI-0001 opened. Programme: PROG-AI. First record in AI series." }
  ],

  status: "open",
};
