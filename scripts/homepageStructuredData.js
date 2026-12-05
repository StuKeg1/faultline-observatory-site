/** Homepage-only identity metadata. No claim-level schema or review verdicts. */
const SITE = "https://faultlinewatch.com";
const ORGANIZATION_ID = `${SITE}/#organization`;

export const homepageIdentityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Faultline Observatory",
      url: SITE,
      sameAs: ["https://x.com/FaultlineWatch"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "Faultline Observatory",
      url: `${SITE}/`,
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export function renderHomepageIdentityScript() {
  // Encode markup characters so this stays an inert JSON-LD script.
  const json = JSON.stringify(homepageIdentityGraph).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" data-faultline-identity="homepage">${json}</script>`;
}

export function withHomepageIdentitySchema(html, route) {
  if (route !== "/") return html;
  if (!html.includes("</head>")) throw new Error("Homepage head closing tag missing");
  if (html.includes('data-faultline-identity="homepage"')) throw new Error("Duplicate homepage identity schema");
  return html.replace("</head>", `    ${renderHomepageIdentityScript()}\n  </head>`);
}
