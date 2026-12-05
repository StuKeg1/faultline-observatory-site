/**
 * FR-AM-0004 — Commercial Fusion Power — Net Electricity at Grid Scale
 * Programme: PROG-AM
 * Converted from HTML record by convert-records.js
 *
 * Constitutional rules:
 * - assessments[] is append-only; currentAssessment is DERIVED, never stored here
 * - mutationLog[] is append-only, newest first
 * - Transition Feed is DERIVED from assessments where pressureState changed
 */

export const FR_AM_0004 = {
  id: "FR-AM-0004",
  programme: "PROG-AM",
  lastProvenanceReview: "2026-12-05",
  provenanceReviewId: "LPR-001-D98",
  provenanceOutcome: "verified",
  provenanceRepairStatus: "not_required",

  claim: {
    statement: "A commercially viable fusion power plant can generate net electricity at grid scale.",
    shortLabel: "Commercial Fusion Power — Net Electricity at Grid Scale",
    openedDate: "2024-01-15",
  },

  instances: [
    {
      id: "IN-001",
      qualifiedEvent: "JET and ITER-predecessor experiments — Q < 1, physics established",
      description: "The Joint European Torus (JET) reached a plasma energy gain of Q = 0.64 in 1997, producing 16 MW of fusion power from 25 MW of input heating. A later deuterium-tritium campaign produced 59 megajoules over five seconds in an experiment conducted in 2021 and announced in February 2022. These tokamak results establish that controlled deuterium-tritium fusion and sustained high-energy plasma operation are physically achievable, but neither experiment generated electricity and neither crossed plant-level energy breakeven. They are supportive pre-threshold physics evidence, not demonstrations of threshold 1.",
      vectors: ["neutral--pre-threshold-physics-established"],
      date: "1997–2022",
      sourceReference: "JET 1997 D-T campaign; EUROfusion, ‘European research reaches highest sustained energy from fusion’ (9 Feb 2022)",
      sources: [
        { citation: "Physics World, ‘Fusion energy record smashed by Joint European Torus facility’ (9 February 2022)", url: "https://physicsworld.com/a/fusion-energy-record-smashed-by-joint-european-torus-facility/", locator: "1997 JET peak 16 MW fusion power from 25 MW input heating, Q = 0.64; separate from 2021 sustained 59 MJ shot" },
        { citation: "EUROfusion, ‘JET’s 1997 deuterium-tritium campaign’ — 16 MW fusion power and Q = 0.64", locator: "1997 D-T performance result" },
        { citation: "EUROfusion, ‘European research reaches highest sustained energy from fusion’ (9 Feb 2022)", url: "https://euro-fusion.org/eurofusion-news/dte3record/", locator: "59 MJ over five seconds; experiment performed in 2021" },
      ],
    },
    {
      id: "IN-002",
      qualifiedEvent: "NIF ignition — first fusion Q > 1 (target gain)",
      description: "The National Ignition Facility (NIF) at Lawrence Livermore National Laboratory achieved ignition on 5 December 2022, producing 3.15 megajoules of fusion energy from 2.05 megajoules of laser energy delivered to the target — a target gain of about 1.54. This was the first laboratory experiment in which fusion output exceeded the laser energy incident on the target. It did not cross threshold 1: the comparison excludes the much larger electrical energy required to operate NIF, and the facility neither produced nor exported electricity. The result is nevertheless a genuine physics milestone that supports the ESCALATING assessment by demonstrating positive target-level fusion gain while leaving plant-level net electricity undemonstrated.",
      vectors: ["supportive--target-ignition-not-plant-level-net"],
      date: "Dec 2022",
      sourceReference: "Lawrence Livermore National Laboratory, 5 December 2022 ignition experiment",
      sources: [
        { citation: "Lawrence Livermore National Laboratory, ‘Lawrence Livermore National Laboratory achieves fusion ignition’ (13 Dec 2022)", url: "https://www.llnl.gov/article/49306/lawrence-livermore-national-laboratory-achieves-fusion-ignition", locator: "3.15 MJ fusion yield from 2.05 MJ laser energy delivered to the target" },
      ],
    },
    {
      id: "IN-003",
      qualifiedEvent: "Private fusion industry — Commonwealth Fusion, TAE, Helion, and others",
      description: "These are not experimental results demonstrating the claim's thresholds; they are technology-development milestones and commercial commitments. Commonwealth Fusion Systems and MIT demonstrated a 20-tesla high-temperature-superconducting magnet in 2021, an enabling result for the compact SPARC tokamak, while Helion announced a power-purchase agreement under which Microsoft is expected to buy electricity from a planned fusion plant targeted for 2028. Helion is backed personally by Sam Altman; this is not institutional backing by OpenAI. Helion's 2023 announcement identifies the electricity-supply agreement and 2028 target; Helion's September 2024 US Senate testimony separately confirms contractual penalties for non-delivery and distinguishes planned initial operations in 2028 from full commercial supply in 2029. Neither source establishes a broad ‘revenue guarantee’. Along with alternative-confinement programmes such as TAE Technologies, these developments show serious engineering and commercial pursuit without demonstrating plant-level net electricity, grid-scale capacity or commercial viability.",
      vectors: ["partial--engineering-progress-no-threshold-met"],
      date: "2021–24",
      sourceReference: "MIT PSFC/CFS 20 T magnet demonstration (2021); Helion–Microsoft power-purchase agreement (2023)",
      sources: [
        { citation: "MIT Plasma Science and Fusion Center, ‘MIT-designed project achieves major advance toward fusion energy’ (8 Sep 2021)", url: "https://news.mit.edu/2021/MIT-CFS-major-advance-toward-fusion-energy-0908", locator: "20-tesla large-scale high-temperature-superconducting magnet demonstration" },
        { citation: "Helion Energy, ‘Helion announces world’s first fusion energy purchase agreement with Microsoft’ (10 May 2023)", url: "https://www.helionenergy.com/articles/helion-announces-worlds-first-fusion-ppa-with-microsoft/", locator: "Power-purchase agreement and stated 2028 target; penalties not disclosed in this announcement" },
        { citation: "Jackie Siebens (Helion), testimony to US Senate, September 2024", url: "https://www.govinfo.gov/content/pkg/CHRG-118shrg57016/html/CHRG-118shrg57016.htm", locator: "Contractual non-delivery penalties; initial operations 2028 versus full commercial supply 2029" },
      ],
    },
    {
      id: "IN-004",
      qualifiedEvent: "ITER construction and DEMO roadmap — public programme trajectory",
      description: "ITER, the international tokamak under construction in France, is designed to produce 500 MW of thermal fusion power from 50 MW of external plasma heating, corresponding to plasma Q ≥ 10. This is not plant-level net energy or net electricity: Q compares fusion power with power coupled to the plasma, and ITER is not designed to generate electricity. Under ITER's proposed 2024 baseline approach, endorsed by the ITER Council as a working plan rather than formally approved as a complete revised baseline, operation at full magnetic energy is targeted for 2036 and deuterium-tritium operation for 2039. A later demonstration-power-plant programme such as European DEMO would have to address electricity production and the remaining fuel-cycle and materials requirements. The programme is therefore roadmap evidence of sustained engineering pursuit, not evidence that any of this record's three thresholds has been crossed or is near achievement.",
      vectors: ["neutral--roadmap-evidence"],
      date: "2024–39",
      sourceReference: "ITER objectives and proposed 2024 baseline approach endorsed as a working plan",
      sources: [
        { citation: "ITER Organization, ‘What will ITER do?’", url: "https://www.iter.org/fusion-energy/what-will-iter-do", locator: "500 MW fusion power from 50 MW plasma heating; ITER will not generate electricity" },
        { citation: "ITER Organization, updated baseline presented (2024)", url: "https://www.iter.org/node/20687/updated-baseline-presented", locator: "Proposed 2036 and 2039 milestones" },
        { citation: "ITER Organization, ITER Council support for baseline approach (2024)", url: "https://www.iter.org/node/20687/support-baseline-approach", locator: "Endorsement of overall approach as working plan, not complete formal baseline approval" },
      ],
    },
    {
      id: "IN-005",
      qualifiedEvent: "Economic viability analyses — cost projections and comparison with alternatives",
      description: "Peer-reviewed economic studies model possible fusion-generation costs, but their results depend on assumed plant capital cost, availability, component lifetime, recirculating power, financing and the value assigned to firm low-carbon generation. Entler et al. and Lindley et al. show that cost competitiveness is conditional on engineering and operational parameters that no commercial fusion plant has yet demonstrated; they do not establish a reliable market-wide $50–150/MWh range or a 2040s delivery date. This is prospective evidence relevant to threshold 3, not an observed cost result. Commercial viability therefore cannot yet be assessed from operating data and remains the most distant of the claim's three thresholds.",
      vectors: ["partial--threshold-3-projected-not-demonstrated"],
      date: "2023–24",
      sourceReference: "Entler et al., Energy 152 (2018), doi:10.1016/j.energy.2018.03.130; Lindley et al., Energy Policy 177 (2023), doi:10.1016/j.enpol.2023.113511",
      sources: [
        { citation: "Entler et al., ‘Approximation of the economy of fusion energy’, Energy 152 (2018) 489–497", doi: "10.1016/j.energy.2018.03.130", locator: "Modelled fusion-plant economic assumptions and sensitivity" },
        { citation: "Lindley, Roulstone, Locatelli and Rooney, ‘Can fusion energy be cost-competitive and commercially viable? An analysis of magnetically confined reactors’, Energy Policy 177 (2023) 113511", doi: "10.1016/j.enpol.2023.113511", locator: "Conditional cost-competitiveness analysis" },
      ],
    },
    {
      id: "IN-006",
      qualifiedEvent: "2025 construction and demonstration milestones — SPARC, General Fusion, DOE roadmap",
      description: "These developments form a concentrated burst of pre-threshold engineering activity, but none demonstrates the claim. Commonwealth Fusion Systems began assembly of its SPARC tokamak in March 2025, targeting a plasma net-energy result rather than grid electricity. General Fusion reported first plasma in its Lawson Machine 26 demonstration device in February 2025, using a magnetised-target-fusion approach distinct from a tokamak. The U.S. Department of Energy announced its fusion science and technology roadmap in 2025, describing contributions from more than 600 researchers, engineers and industry stakeholders. A later June 2026 published roadmap reports broader participation figures, including more than 800 contributors, 15 private-sector companies, more than 10 national laboratories and more than 72 universities; those later figures are not attributed to the 2025 announcement. No event produced plant-level net electricity, grid-scale output or demonstrated commercial viability.",
      vectors: ["partial--engineering-milestones-no-threshold-met"],
      date: "2025",
      sourceReference: "CFS SPARC assembly; General Fusion LM26 first plasma; U.S. DOE Fusion Science and Technology Roadmap",
      sources: [
        { citation: "Commonwealth Fusion Systems, SPARC tokamak assembly announcement (March 2025)", locator: "Start of SPARC assembly and plasma net-energy objective" },
        { citation: "General Fusion, Lawson Machine 26 first-plasma announcement (February 2025)", locator: "LM26 first plasma" },
        { citation: "U.S. Department of Energy, 2025 roadmap announcement", url: "https://www.energy.gov/articles/energy-department-announces-fusion-science-and-technology-roadmap-accelerate-commercial", locator: "2025 announcement; more than 600 contributors" },
        { citation: "U.S. Department of Energy, Fusion Science and Technology Roadmap (June 2026)", url: "https://www.energy.gov/documents/fusion-science-and-technology-roadmap", locator: "Later published roadmap; more than 800 contributors and institutional participation counts; not a 2025 result" },
      ],
    },
    {
      id: "IN-007",
      qualifiedEvent: "Helical Fusion / NIFS UROCOIC HTS coil — stellarator-specific high-current magnet engineering enters peer-reviewed literature",
      description: "A Helical Fusion / National Institute for Fusion Science collaboration reports peer-reviewed testing of a double-pancake coil wound with the UROCOIC high-temperature-superconducting conductor developed for helical-stellarator magnets. The coil operated stably at 40 kA without quench under a 7 T externally applied field, experienced local fields up to 8.9 T, withstood electromagnetic forces of 356 kN/m, and operated for approximately 280 seconds at 10–30 K. The underlying experiment was first announced in 2025; publication in the Journal of Physics: Conference Series in August 2026 is a verification event rather than a second technical milestone. The result is supportive pre-threshold engineering evidence because it extends manufactured, institutionally tested HTS magnet development beyond the tokamak/SPARC pathway into a distinct stellarator architecture. It does not demonstrate a reactor-scale magnet system, fusion gain, plant-level net electricity, grid-scale output, tritium self-sufficiency, neutron-environment durability, or commercial viability.",
      vectors: ["partial--peer-reviewed-stellarator-hts-magnet-engineering-no-threshold-met"],
      date: "2025; peer-reviewed 2026-08",
      sourceReference: "Y. Narushima et al., Journal of Physics: Conference Series 3278 (2026) 012031; Helical Fusion / NIFS UROCOIC double-pancake coil testing",
      sources: [{"citation": "Narushima et al. Experiment of a Double-Pancake Coil Wound by UROCOIC Conductor for Application in Helical Fusion Reactors. Journal of Physics: Conference Series 3278, 012031 (2026).", "doi": "10.1088/1742-6596/3278/1/012031", "url": "https://iopscience.iop.org/article/10.1088/1742-6596/3278/1/012031", "locator": "Component coil test; does not establish whole-reactor operation."}],
    },
    {
      id: "IN-008",
      qualifiedEvent: "JET DTE3 final deuterium-tritium campaign — 69.26 MJ fusion energy, below plasma breakeven",
      description: "JET's final deuterium-tritium experimental campaign in 2023 produced 69.26 megajoules of fusion energy in a single pulse over six seconds, reported publicly in February 2024. Subsequent scientific analysis places average plasma energy gain for this pulse at approximately Q = 0.36. This is a substantive tokamak operating and fuel-handling milestone, extending the earlier JET results in IN-001, but remains below plasma breakeven; JET neither generated nor exported electricity. The result therefore supports pre-threshold fusion engineering without demonstrating plant-level net electricity, grid-scale output or commercial viability. This is an historical result admitted in the 2026-10-30 Normal Record Review, not a new 2026 experiment.",
      vectors: ["supportive--high-output-dt-operation-below-plasma-breakeven"],
      date: "2023; announced 2024-02",
      sourceReference: "UKAEA / EUROfusion JET DTE3 final campaign; subsequent scientific analysis of 69.26 MJ pulse",
      sources: [
        { citation: "EUROfusion, JET final deuterium-tritium experiments (February 2024)", url: "https://euro-fusion.org/eurofusion-news/dte3record/", locator: "2023 DTE3 campaign and 69.26 MJ fusion-energy pulse; announcement February 2024" },
        { citation: "UK Atomic Energy Authority, JET final experiments announcement (February 2024)", url: "https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record", locator: "JET record result; experimental rather than electricity-producing facility" },
      ],
    },
    {
      id: "IN-009",
      qualifiedEvent: "General Fusion LM26 — compressional electron heating above 1 keV in magnetized target fusion",
      description: "On 8 October 2026 General Fusion and the UK Atomic Energy Authority announced an LM26 magnetized-target-fusion compressional-heating result. A technical preprint reports a peak electron temperature of 1180 ± 65 eV from filtered X-ray diagnostics, supported by adjacent Thomson-scattering measurements of 1090 ± 40 eV; deuterium ion temperature of 459 ± 33 eV is inferred from neutron yield. The Thomson-scattering measurement was developed with UKAEA specialists, strengthening diagnostic scrutiny, but the reported work remains submitted for peer review and is not independent replication of fusion gain. LM26's solid-lithium-liner compression experiment is distinct from the earlier first-plasma milestone in IN-006 and from the proposed commercial liquid-metal-wall plant. It does not demonstrate plasma net-energy gain, the Lawson criterion, plant-level net electricity, grid-scale electricity generation or commercial viability. The next 10 keV milestone and proposed first-of-a-kind plant around 2035 are targets, not achieved outcomes.",
      vectors: ["supportive--mtf-compressional-heating-pre-threshold"],
      date: "2026-10-08",
      sourceReference: "Howard et al., arXiv:2610.11890; Carle et al., arXiv:2610.11769; UKAEA / General Fusion joint announcement (8 Oct 2026)",
      sources: [
        { citation: "Howard et al., ‘Compressional heating above 1 keV on the LM26 magnetized target fusion machine’ (8 October 2026), preprint", url: "https://arxiv.org/abs/2610.11890", locator: "1180 ± 65 eV X-ray, 1090 ± 40 eV Thomson scattering, 459 ± 33 eV inferred ion temperature; peer review pending" },
        { citation: "Carle et al., ‘Thomson Scattering Measurement of 1 keV Electron Temperature on Lawson Machine 26’ (8 October 2026), preprint", url: "https://arxiv.org/abs/2610.11769", locator: "Thomson scattering diagnostic and 1090 ± 40 eV LMC-12 measurement" },
        { citation: "UK Atomic Energy Authority, ‘UKAEA, General Fusion announce Magnetised Target Fusion milestone’ (8 October 2026)", url: "https://www.gov.uk/government/news/ukaea-general-fusion-announce-magnetised-target-fusion-milestone", locator: "UKAEA diagnostic collaboration, reported 1 keV milestone, submitted peer review and prospective 10 keV / 2035 targets" },
      ],
    },
    {
      id: "IN-010",
      qualifiedEvent: "Helion Orion / Microsoft electricity delivery — 2028 initial operations distinguished from full contracted output",
      description: "Helion's May 2023 Microsoft power-purchase announcement targeted a fusion power plant online by 2028, with at least 50 MW of electricity after a one-year ramp-up. Later Helion project descriptions refer to initial Orion operations beginning in 2028, which is not equivalent to 50 MW commercial delivery in that year. September 2026 reporting quotes a Helion public-affairs representative clarifying that full 50 MW operation would not occur in 2028, while a year-end 2028 grid-connection and initial-operations milestone remained the company's stated objective; the later full-output window is reported rather than a verified commissioning schedule. The earlier 2024 Senate testimony separately distinguished 2028 initial operations from full commercial supply in 2029. This instance records the evolving public delivery interpretation, not a demonstrated fusion-electricity result or proof of contractual breach. Neither construction progress nor a power-purchase agreement establishes plant-level net electricity, grid-scale generation or commercial viability.",
      vectors: ["partial--commercial-timeline-qualified-no-delivery-demonstrated"],
      date: "2023–2026; clarification reported 2026-09",
      sourceReference: "Helion 2023 Microsoft power-purchase announcement; Orion project materials; 2024 Senate testimony; September 2026 reported clarification",
      sources: [
        { citation: "Helion Energy, ‘Helion announces world’s first fusion energy purchase agreement with Microsoft’ (10 May 2023)", url: "https://www.helionenergy.com/articles/helion-announces-worlds-first-fusion-ppa-with-microsoft/", locator: "2028 online target and at least 50 MW following a one-year ramp-up" },
        { citation: "Helion Energy, Orion project page", url: "https://www.helionenergy.com/orion/", locator: "Current company description of initial operations beginning in 2028; not evidence of 50 MW output" },
        { citation: "Jackie Siebens (Helion), testimony to US Senate (September 2024)", url: "https://www.govinfo.gov/content/pkg/CHRG-118shrg57016/html/CHRG-118shrg57016.htm", locator: "Distinction between initial 2028 operations and full commercial supply in 2029" },
      ],
    },
    {
      id: "IN-011",
      qualifiedEvent: "Peer-reviewed theoretical critiques of Helion-style pulsed D–³He field-reversed-configuration fusion",
      description: "Two 2026 peer-reviewed Journal of Fusion Energy studies critically examine physical and energy-balance assumptions relevant to Helion's proposed pulsed, deuterium–helium-3 field-reversed-configuration fusion architecture. Lackner and co-authors analyse ion-to-electron energy transfer and the difficulty of maintaining sufficiently hot ions relative to electrons during the fusion-relevant interval. Nicolas and co-authors model energy balance and confinement requirements, including demanding confinement times for the examined magnetic-field conditions and distinctions between circulating magnetic energy and energy coupled into the plasma. These are related but separately attributed theoretical analyses, not two independent experimental reactor failures. Their conclusions depend on model assumptions and their applicability to Helion's precise pulse dynamics and direct electrical recovery design remains disputed by the company. Neither paper directly measures Helion's reactor performance, experimentally falsifies its concept, or establishes failure of the wider commercial-fusion claim. They increase theoretical scrutiny of one architecture while plant-level net electricity, grid-scale generation and commercial viability remain undemonstrated.",
      vectors: ["challenging--model-dependent-helion-energy-balance-and-confinement"],
      date: "2026-02–03",
      sourceReference: "Lackner et al. and Nicolas et al., Journal of Fusion Energy (2026), separate theoretical critiques of pulsed D–³He FRC fusion",
      sources: [
        { citation: "Lackner et al., Journal of Fusion Energy (2026), theoretical analysis of ion–electron energy transfer", doi: "10.1007/s10894-026-00554-2", url: "https://doi.org/10.1007/s10894-026-00554-2", locator: "Modelled ion/electron temperature equilibration and fusion-yield limitations; theoretical, not experimental falsification" },
        { citation: "Nicolas et al., Journal of Fusion Energy (2026), energy-balance and confinement analysis of D–³He FRC fusion", doi: "10.1007/s10894-026-00565-z", url: "https://doi.org/10.1007/s10894-026-00565-z", locator: "Modelled confinement and magnetic/plasma energy-accounting constraints; not a measured Helion reactor failure" },
      ],
    },
  ],

  assessments: [
    // APPEND-ONLY. Do not modify existing entries.
    {
      id: "AS-001",
      date: "2024-01-15",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "The claim requires three thresholds to be met simultaneously: net electricity at plant level, grid-scale capacity, and commercial viability. None has been demonstrated. The furthest-reached threshold is threshold 1 (net electricity), which has been approached but not achieved at the plant level — NIF achieved Q > 1 at target level, not at facility level. Thresholds 2 and 3 are not yet addressable by current experimental evidence. The pressure state is ESCALATING. The NIF ignition result (INST-002) demonstrates that positive fusion energy gain is achievable in the laboratory, a necessary, though not sufficient, precondition for all three thresholds even though it satisfies none of them directly. Substantial private capital (INST-003) and a public ITER/DEMO roadmap (INST-004) indicate the engineering path is being actively pursued, but threshold 1 (plant-level net electricity) remains undemonstrated, and thresholds 2 and 3 cannot yet be meaningfully assessed given the sequential dependency between them (BN-001).",
      assessorNote: null,
    },
    {
      id: "AS-002",
      date: "2026-06-29",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "No threshold has been crossed since AS-001. Threshold 1 (plant-level net electricity) remains undemonstrated; SPARC's own net-energy target is dated for 2026 and is not yet realised as of this assessment. What has changed is the density of engineering-milestone activity: SPARC assembly beginning, General Fusion's first-plasma result, and a coordinated DOE commercialisation roadmap all occurred within roughly the same window (late 2025), constituting the most concentrated burst of public engineering progress since the 2022 NIF/JET results that originally moved this record into ESCALATING. None of IN-006's events individually changes the assessment — they are pre-threshold engineering progress, the same evidence category as IN-003 — but their concentration is itself worth noting against OQ-001's resolution-criteria question: if SPARC's stated 2026 net-energy target is met, the Observatory will need exactly the governed procedure OQ-001 asks for and does not yet have.",
      assessorNote: "Sourced from: Commonwealth Fusion Systems public statements on SPARC assembly timeline (Q1 2025); General Fusion press materials and Utility Dive coverage of LM26 first-plasma milestone (Feb 2025, reported Sept 2025); U.S. DOE fusion-commercialisation roadmap announcement (Oct 2025). Accessed via secondary reporting, not primary DOE/company technical filings — primary sourcing recommended before treating SPARC's 2026 target date as confirmed rather than stated.",
    },
    {
      id: "AS-003",
      date: "2026-09-19",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "LPR-001-D21 correction preserves the substantive ESCALATING / VS-02 assessment while tightening its evidentiary basis. JET established high-output deuterium-tritium tokamak operation but not energy breakeven or electricity generation; NIF achieved a target gain of about 1.54, not facility-level net energy. Private magnet, machine-construction and commercial-agreement milestones show sustained engineering pursuit, while ITER remains a non-electricity-producing experiment whose revised deuterium-tritium phase begins in 2039. No plant has produced net electricity, operated at grid scale or demonstrated commercial viability, so none of the claim's three thresholds has been crossed.",
      assessorNote: "Corrective assessment following LPR-001-D21 bounded provenance repair. AS-001 and AS-002 are preserved append-only; IN-001 through IN-006 were source-bounded and representation or attribution errors corrected. IN-007 passed review. The later JET 69.26 MJ result remains outside this correction for Normal Record Review.",
    },
    {
      id: "AS-004",
      date: "2026-10-19",
      pressureState: "escalating",
      verificationStage: "VS-03",
      changeKind: "verification_stage_correction",
      summary: "This is a Verification Stage correction using evidence already admitted, not a newly observed fusion advance. Independent scientific, engineering and economic scrutiny of the commercial-fusion claim supports Audit (VS-03). The September source corrections limit what JET, NIF, private engineering milestones and conditional cost studies establish; they do not remove that scrutiny or return the record to publication-only evidence. The July ratified review assigned VS-03 to AS-001 and AS-002; AS-003 retained the originally stored VS-02 without reconciling that interpretation. VS-03 now corrects the current assignment while preserving that history. ESCALATING is unchanged: no retained evidence demonstrates the conjunction of plant-level net electricity, grid-scale output and commercial viability. Repeated target ignition or enabling magnet results do not establish independent replication or operation of that full claim.",
      assessorNote: "Operator-ratified stage reconciliation, 19 October 2026, following the bounded two-record review. Authority: VS Semantic-Authority Ruling (22 July 2026) and Legacy VS Assignment Review (23 July 2026). Decision, evidence boundaries and preservation receipt: docs/reviews/AM-0004-BT-0003-STAGE-RECONCILIATION-2026-10-19.md. Applies the current retained evidence to the July Audit reasoning; it does not automatically extend a historical overlay to a later assessment. AS-001–AS-003, their stored stages and both July overlays are preserved. No new evidence instance or Pressure State transition; no later JET result admitted.",
    },
    {
      id: "AS-005",
      date: "2026-10-30",
      pressureState: "escalating",
      verificationStage: "VS-03",
      changeKind: "reaffirmation",
      summary: "Normal Record Review admits the previously deferred JET DTE3 result (IN-008): a 2023 deuterium-tritium pulse produced 69.26 MJ of fusion energy over six seconds, announced in 2024, with reported plasma gain below unity (approximately Q = 0.36). This extends the evidence for sustained high-output tokamak operation but does not establish plasma breakeven, electricity generation, plant-level net electricity, grid-scale output or commercial viability. None of the claim's three thresholds is crossed. ESCALATING / VS-03 is reaffirmed, without treating this historical experiment as a new 2026 breakthrough.",
      assessorNote: "Operator-approved Normal Record Review, 30 October 2026. Historical JET DTE3 evidence admitted separately from IN-001; primary institutional reporting and subsequent scientific analysis considered. Existing assessments retained append-only. No pressure-state or verification-stage transition.",
    },
    {
      id: "AS-006",
      date: "2026-10-30",
      pressureState: "escalating",
      verificationStage: "VS-03",
      changeKind: "reaffirmation",
      summary: "Normal Record Review admits General Fusion's October 2026 LM26 compressional-heating result as IN-009. Two technical preprints report electron temperatures above 1 keV measured through complementary diagnostics, with Thomson scattering developed in collaboration with UKAEA and ion heating inferred from neutron yield. This adds experimentally measured progress in magnetized target fusion, separate from LM26's earlier first-plasma event, but neither demonstrates plasma net-energy gain nor crosses the claim's thresholds of plant-level net electricity, grid-scale output and commercial viability. The technical papers are preprints submitted for peer review; joint diagnostic work is not independent replication of the commercial-power claim. ESCALATING / VS-03 is reaffirmed, with 10 keV, the Lawson criterion and a first-of-a-kind plant remaining prospective milestones.",
      assessorNote: "Operator-approved Normal Record Review, 30 October 2026. Primary sources: Howard et al. arXiv:2610.11890, Carle et al. arXiv:2610.11769, UKAEA joint release dated 8 October 2026. IN-006 first-plasma history and AS-001 through AS-005 preserved append-only; no pressure-state or verification-stage transition.",
    },
    {
      id: "AS-007",
      date: "2026-10-30",
      pressureState: "escalating",
      verificationStage: "VS-03",
      changeKind: "reaffirmation",
      summary: "Normal Record Review admits IN-010 to preserve the trajectory of Helion's commercial electricity-delivery expectations. The original 2023 Microsoft agreement anticipated a plant online in 2028 and at least 50 MW after ramp-up; later Orion descriptions and the company's 2024 Senate testimony distinguish initial 2028 operations from later full commercial supply. September 2026 reporting further qualifies the interpretation of full 50 MW delivery in 2028, but a reported schedule is not independently verified commissioning evidence. These developments reduce support for treating 2028 as an achieved or assured full-output milestone without establishing technological failure or contractual breach. No fusion plant has demonstrated the claim's three combined thresholds: plant-level net electricity, grid-scale generation and commercial viability. ESCALATING / VS-03 is reaffirmed.",
      assessorNote: "Operator-approved Normal Record Review, 30 October 2026. IN-010 records a delivery-timeline clarification, not a scientific demonstration. September 2026 reporting remains a secondary-source qualification and is not elevated to independently confirmed contractual terms. Nicolas and Lackner technical critiques explicitly deferred to separate source-level Normal Record Review. All previous assessments preserved.",
    },
    {
      id: "AS-008",
      date: "2026-10-30",
      pressureState: "escalating",
      verificationStage: "VS-03",
      changeKind: "reaffirmation",
      summary: "Normal Record Review admits IN-011: two separately attributed peer-reviewed theoretical critiques of assumptions relevant to Helion's pulsed deuterium–helium-3 field-reversed-configuration concept. The studies identify potentially demanding ion–electron temperature separation, confinement and energy-accounting requirements. Their shared direction strengthens theoretical resistance to one proposed fusion architecture, but the findings are model-dependent, contested in applicability by Helion, and do not constitute direct experimental falsification or two independent reactor failures. Other fusion architectures are not resolved by these analyses. No plant has demonstrated the record's conjunction of net electricity, grid-scale output and commercial viability. ESCALATING / VS-03 is reaffirmed while explicitly recognizing stronger theoretical scrutiny.",
      assessorNote: "Operator-approved Normal Record Review, 30 October 2026. Sources: Lackner et al. DOI 10.1007/s10894-026-00554-2 and Nicolas et al. DOI 10.1007/s10894-026-00565-z. Peer-reviewed theoretical analyses admitted as a single grouped instance with separate citations; no experimental result inferred, no new pressure-state or verification-stage transition. Prior evidence and assessments preserved.",
    },
  ],

  mechanisms: [
    {
      id: "RM-001",
      type: "RESISTANCE MECHANISM",
      description: "Engineering energy-chain gap. NIF achieved target gain greater than one by producing 3.15 MJ from 2.05 MJ of laser energy delivered to the target, but the comparison excludes the hundreds of megajoules of electricity needed to operate the laser system and the experiment generated no electricity. Crossing from target or plasma gain to plant-level net electricity requires substantially higher fusion gain together with efficient drivers, heat capture, electricity conversion and low recirculating power. Magnetic-confinement programmes face a different engineering chain but the same claim-level boundary: no approach has yet exported net electricity. The resistance mechanism is not that fusion physics is invalid; it is the unresolved full-system conversion from a fusion experiment to a self-sustaining electricity-generating plant.",
    },
    {
      id: "RM-002",
      type: "RESISTANCE MECHANISM",
      description: "Materials and tritium breeding. A commercial fusion plant requires plasma-facing materials that survive neutron bombardment at intensities not yet tested at relevant fluence levels, and must breed its own tritium fuel from lithium blankets at breeding ratios sufficient to sustain operation. Neither materials performance at commercial fluence nor tritium breeding at the required ratio has been demonstrated in a fusion environment. These are threshold 2 problems — they must be solved before grid-scale operation is achievable. They are not currently active research frontiers in the same sense as plasma physics; they are known engineering gaps that will become critical as the field advances toward threshold 2.",
    },
    {
      id: "BN-001",
      type: "BOTTLENECK",
      description: "Three-threshold sequential dependency. The claim's three thresholds are ordered and each is necessary for the next. Demonstrating threshold 1 does not demonstrate the claim; it removes one obstacle to demonstrating threshold 2, which in turn removes one obstacle to demonstrating threshold 3. This creates a sequential dependency bottleneck: evidence on threshold 2 cannot be gathered until threshold 1 is achieved; evidence on threshold 3 cannot be gathered until threshold 2 is achieved. The record will therefore remain in ESCALATING for threshold-1 evidence for an extended period before threshold-2 evidence begins to accumulate. The bottleneck is structural — it is a property of the claim's architecture, not of any specific technical difficulty.",
    },
    {
      id: "AT-001",
      type: "ATTRACTOR",
      description: "First plant-level net electricity demonstration. The specific event that would materially engage a governed reassessment of whether this record should move from ESCALATING toward RESOLVING is a demonstration of net electricity at the plant level — Q > 1 relative to all energy inputs, with the excess delivered to the grid. This is expected to occur, if at all, in a private or public demonstration plant in the 2030s. It would satisfy threshold 1 and open the evidential path to thresholds 2 and 3. The attractor is clearly defined, practically anticipated, and the primary evidence target for this record's near-term development.",
    }
  ],

  lineage: {
    items: [
    { year: "1950s–80s", text: "Fusion as perpetual near-future technology. The observation that \"fusion is always 30 years away\" enters the scientific culture. The claim exists but its timeline is consistently underestimated. The engineering gap between laboratory physics and commercial power is not yet quantified." },
    { year: "1997", text: "JET achieves the highest tokamak plasma gain to date, reaching Q = 0.64 with 16 MW of fusion power from 25 MW of input heating. The gap to plasma breakeven is quantified, while plant-level net electricity remains a substantially stronger boundary. International consensus forms around ITER as the pathway to plasma Q ≥ 10." },
    { year: "2010s", text: "Private fusion industry emerges. Venture capital begins funding alternative confinement approaches. The timeline compresses in private-sector projections. Commercial viability enters the claim as an explicit criterion rather than an assumed consequence." },
    { year: "2022", text: "JET's 59 MJ result from its 2021 campaign is announced, and NIF produces 3.15 MJ from 2.05 MJ delivered to the target. NIF demonstrates positive target-level fusion gain, while neither facility produces net electricity. The claim transitions from EMERGING to ESCALATING; the full-system engineering gap becomes the principal boundary." },
    { year: "2023–24", text: "Private capital commitments and the Helion–Microsoft power-purchase agreement place electricity delivery on a contractual 2028 target. The agreement is prospective commercial commitment, not evidence of revenue, electricity production or viability, and it does not change any threshold." }
    ],
    relatedRecords: [],
  },

  openQuestions: [
    {
      id: "OQ-001",
      question: "When threshold 1 (net electricity) is demonstrated, what pressure state should the claim enter? RESOLVING requires the claim to be on a clear trajectory toward full confirmation. But two further thresholds remain, each requiring decades of additional engineering. The Observatory has no governed procedure for a claim where a major threshold is met but the claim is far from full confirmation. This is the resolution-criteria question for this record.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-002",
      question: "Should the three-threshold structure generate three separate records, or does the sequential dependency justify tracking all three within a single record? The corpus lesson from FR-QE-0002 applies: claims that bundle sub-components resolving on different timescales generate bottlenecks belonging to the claim rather than the frontier. The Scope Note acknowledges this tension without resolving it.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-003",
      question: "Does the private fusion industry's commercial commitment — particularly the Helion/Microsoft agreement — constitute evidence for the claim, or is it prospective interest rather than demonstrated capability? The corpus has no precedent for a commercial contract as an evidence object.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-004",
      question: "SPARC's stated target is plasma net energy (Q > 1), not plant-level net electricity. If achieved, it would be a major magnetic-confinement milestone but would not satisfy threshold 1 because SPARC is not designed to export electricity and plasma Q excludes the plant's full energy chain. What additional evidence boundary — including all-system energy accounting and electricity delivered beyond internal plant demand — must be met before OQ-001's pressure-state question is activated?",
      raisedDate: "2026-06-29",
    }
  ],

  realizationNotes: [
    {
      id: "REN-001",
      note: "Realization currently depends on plant-scale magnet/confinement engineering, tritium-breeding infrastructure, and licensing pathways for grid-connected fusion electricity. These lie outside the evidence required to establish positive fusion gain.",
      conflation: null,
      raisedDate: "2026-07-08",
      status: "open",
      closedDate: null,
      closedNote: null,
    }
  ],

  mutationLog: [
    { id: "M-027", date: "2026-12-05", field: "provenance_review", from: "LPR-001-D66 discrepancies_corrected / completed", to: "LPR-001-D98 verified / not_required", note: "Third-cycle bounded provenance audit of all 11 existing evidence instances IN-001–IN-011. Source identities, quantitative results, chronology and claim-level limitations checked against primary laboratory, governmental, research, publisher and originating-organisation material. All 11 supported at the level of primary abstracts or source releases; IOP full text for IN-007 access-limited but DOI and original experiment details corroborated by Helical Fusion/NIFS-originating release. No newly identified material discrepancy, no structured-source enrichment, no wholly unverifiable instance and no new scientific evidence admitted. Distinctions preserved: target/plasma gain versus net electricity; ITER working baseline; DOE 2025 versus June 2026 roadmap; Helion contractual targets versus output; theoretical critiques versus experimental falsification. ESCALATING / VS-03 unchanged." },
    { id: "M-026", date: "2026-10-31", field: "provenance_status_reconciled", from: "LPR-001-D66 discrepancies_found / completed; missing comma before IN-008", to: "LPR-001-D66 discrepancies_corrected / completed; syntactically valid evidence array", note: "Governance and mechanical syntax repair after operator-approved D66 source corrections landed in M-021 / PR #218. Audit marker already existed on main; reconcile invalid status pairing under repository validator. Restore missing separator between IN-007 and IN-008 introduced in the later Normal Record Review; no scientific descriptions, evidence identity, assessment, state or stage changed. Original D66 receipt retains its original pending audit disposition." },
    { id: "M-025", date: "2026-10-30", field: "normal_record_review", from: "10 evidence instances / AS-007", to: "11 evidence instances / AS-008", note: "Operator-approved admission of two separately attributed peer-reviewed Helion-relevant theoretical critiques as grouped IN-011 and reaffirmation AS-008. Model-dependent challenge distinguished from experimental falsification; other fusion architectures not adjudicated. ESCALATING / VS-03 retained. All prior evidence and assessments preserved." },
    { id: "M-024", date: "2026-10-30", field: "normal_record_review", from: "9 evidence instances / AS-006", to: "10 evidence instances / AS-007", note: "Operator-approved Helion commercial-delivery timeline qualification admitted as IN-010 with reaffirming AS-007. 2028 initial operations distinguished from full 50 MW output and prospective later supply. ESCALATING / VS-03 unchanged; no demonstrated electricity or contractual breach inferred. Nicolas and Lackner technical critiques reserved as separate review candidate." },
    { id: "M-023", date: "2026-10-30", field: "normal_record_review", from: "8 evidence instances / AS-005", to: "9 evidence instances / AS-006", note: "Operator-approved admission of General Fusion October 2026 LM26 compressional-heating result as IN-009 and reaffirmation AS-006. Complementary preprint diagnostics with UKAEA collaboration; no net fusion energy or commercial electricity threshold achieved. ESCALATING / VS-03 retained. Prior evidence and assessments preserved." },
    { id: "M-022", date: "2026-10-30", field: "normal_record_review", from: "7 evidence instances / AS-004", to: "8 evidence instances / AS-005", note: "Operator-approved admission of historical JET DTE3 69.26 MJ result as IN-008 and reaffirmation AS-005. ESCALATING / VS-03 retained; no threshold crossed. Existing evidence and assessments preserved." },
    { id: "M-021", date: "2026-10-30", field: "provenance_repair", from: "LPR-001-D66 discrepancies_found / pending", to: "LPR-001-D66 discrepancies_found / completed", note: "Operator-approved bounded corrections to IN-003 Helion 2024 Senate attribution, IN-004 ITER proposed/endorsed baseline status, and IN-006 DOE 2025 announcement versus June 2026 roadmap chronology. Structured sources corrected; no new evidence instance, assessment, pressure state or verification-stage change. D66 review outcome retained as discrepancies_found; repair marked completed." },
    { id: "M-020", date: "2026-10-30", field: "provenance_review", from: "LPR-001-D21", to: "LPR-001-D66", note: "Second-cycle LPR review: all seven existing evidence instances audited. Three source-faithful (IN-002, IN-005, IN-007); IN-001 source-faithful with one additional structured historical attribution to 1997 JET Q=0.64; zero unverifiable. Three bounded discrepancies retained unmodified pending approval: IN-003 Helion PPA penalties incorrectly attributed to 2023 press release rather than later 2024 Senate testimony; IN-004 proposed/endorsed ITER Baseline 2024 incorrectly called approved revised baseline; IN-006 2025 DOE roadmap event conflated with June 2026 published roadmap counts and source points to unrelated 2024 strategy. No new evidence or assessments admitted. Normal Record Review candidates: JET DTE3 69.26 MJ (2023); General Fusion LM26 1 keV compression (October 2026); Helion Orion 2028/2029 delivery-target clarification. D66 discrepancies_found / pending. Receipt docs/reviews/LPR-001-D66-FR-AM-0004-2026-10-30.json." },
    {"id":"M-019","date":"2026-10-24","field":"editorial_correction","from":"ATTRACTOR wording assigned a governed institutional consequence directly to the future evidence event","to":"ATTRACTOR wording preserves the evidence route while reserving State, Stage, verdict or reopening consequences to governed assessment","note":"Operator-authorised A4 institutional-authority consistency repair. Correct AT-001 explanatory wording only; no new evidence, scientific threshold, evidence target, Pressure State, Verification Stage, assessment or ATTRACTOR identity changed. This repair is independent of the closed ATTRACTOR taxonomy v2 FAIL. Receipt: docs/reviews/A4-INSTITUTIONAL-AUTHORITY-CONSISTENCY-REPAIR-2026-10-24.json."},
    {"id":"M-018","date":"2026-10-19","field":"reference_corrected","from":"Named citations without structured verified links","to":"Verified source links on IN-007","note":"Operator-authorised corpus audit Batch 5 / R05, increment 1. Structured provenance enrichment of already admitted citations; no new evidence or reassessment. Scientific descriptions, vectors, sourceReference, assessments, dates, relationships, review status and all prior mutations preserved. Exact field changes, verification limits and deferred work: docs/reviews/VERIFIED-SOURCE-REPAIRS-INCREMENT-1-2026-10-19.json and companion .md."},
    {"id": "M-017", "date": "2026-10-19", "field": "editorial_correction", "from": "IN-005 named economic paper with mismatched author order, journal/year and DOI", "to": "IN-005 Lindley et al., Energy Policy 177 (2023) 113511; DOI 10.1016/j.enpol.2023.113511", "note": "Operator-approved citation correction following the bounded stage review. Align the named paper with publisher metadata; retain Entler citation, empirical interpretation, instance date and evidence count. No new paper or scientific result admitted. Exact former citation and verification source preserved in docs/reviews/AM-0004-BT-0003-STAGE-RECONCILIATION-2026-10-19.md."},
    {"id": "M-016", "date": "2026-10-19", "field": "assessment_correction", "from": "AS-003 / ESCALATING / VS-02", "to": "AS-004 / ESCALATING / VS-03", "note": "Operator-ratified current-stage reconciliation. Independent scrutiny of the full commercial-fusion claim supports Audit despite no plant threshold being met. Reconcile the September retained-code assignment with July rulings on AS-001/AS-002; preserve all prior assessments, mutations and overlays. No new evidence or Pressure State transition. Receipt: docs/reviews/AM-0004-BT-0003-STAGE-RECONCILIATION-2026-10-19.md."},

    { id: "M-015", date: "2026-09-19", field: "provenance_repair", from: "LPR-001-D21 discrepancies_found / pending", to: "LPR-001-D21 discrepancies_corrected / completed", note: "Bounded correction executed for IN-001 through IN-006. Corrected JET Q and event chronology; corrected NIF yield and target-gain arithmetic; removed the false OpenAI-backing attribution and unsupported revenue-guarantee characterization; separated ITER plasma Q from plant-level net electricity and updated the revised baseline; reconstructed the economic instance around traceable conditional studies; and corrected DOE roadmap participation figures. Structured sources[] added to all repaired instances. IN-007 passed unchanged. AS-001 and AS-002 preserved append-only; corrective AS-003 appended, with RM-001, the directly dependent 1997 and reviewed 2022 and 2023–24 lineage entries, and OQ-004 brought into consistency. Pressure State ESCALATING and Verification Stage VS-02 retained. JET's later 69.26 MJ result remains outside this correction for Normal Record Review." },
    {"id":"M-014","date":"2026-09-06","field":"description_restored","from":"Legacy ingestion cutoffs: mechanisms:RM-001, mechanisms:RM-002, mechanisms:BN-001, mechanisms:AT-001, lineage:2023–24","to":"Source-restored complete descriptions","note":"Editorial Correction (GP-001), RENDER-PILOT-001 content restoration: restored RM-001, RM-002, BN-001, AT-001; lineage 2023–24 from FR_MF_0004_commercial_fusion_power.html (Drive file 1agttcKhzYzuekNWnZmYnUnwQ1XzmPp8-). Each damaged value was a verified prefix of the recovered source after the existing FR-MF to FR-AM identifier migration. Restored the omitted remainder using the original converter text normalization; no inferred completion. Existing later corrections retained. Restoration recovers historical wording and does not reaffirm it as the current assessment. Assessments, evidence instances, open questions, claim, status and rendering eligibility unchanged. Source hashes and field receipt: docs/reviews/render-pilot-content-restoration.json; current-assessment compatibility review: docs/reviews/RENDER-PILOT-001-CONTENT-RESTORATION.md."},
    // APPEND-ONLY. Newest first.
    { id: "M-013", date: "2026-08-27", field: "instance_logged", from: "—", to: "IN-007", note: "IN-007 added following bounded FCIF audit: Helical Fusion / NIFS UROCOIC double-pancake HTS coil result, first announced in 2025 and peer-reviewed in August 2026. Classified as supportive pre-threshold engineering evidence; no pressure-state or verification-stage change." },
    { id: "M-012", date: "2026-07-09", field: "description_reordered", from: "—", to: "DESCRIPTION-REORDERED", note: "Editorial Correction (GP-001): IN-003, IN-006 descriptions reordered per EP-001 — existing closing synthesis sentence moved to opening, no wording added or removed." },
    { id: "M-011", date: "2026-07-08", field: "realization_note_added", from: "—", to: "REN-001", note: "realizationNotes field added to schema. REN-001: plant-scale engineering, tritium-breeding infrastructure, and licensing dependencies distinguished from fusion-gain evidence. Corpus Review — Realization Note Candidates (v2)." },
    { id: "M-010", date: "2026-06-29", field: "open_question_raised", from: "—", to: "OQ-RAISED", note: "OQ-004 added: SPARC's 2026 net-energy target makes OQ-001's resolution-criteria question time-sensitive rather than hypothetical." },
    { id: "M-009", date: "2026-06-29", field: "assessment_issued", from: "AS-001", to: "AS-002", note: "AS-002 issued following targeted reassessment of single-assessment records. Pressure state unchanged: ESCALATING. New evidence (IN-006) is pre-threshold engineering progress; no threshold crossed." },
    { id: "M-008", date: "2026-06-29", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "IN-006 added: SPARC assembly, General Fusion first-plasma, DOE commercialisation roadmap (all 2025)." },
    { id: "M-007", date: "2026-06-18", field: "record_id_migrated", from: "FR-MF-0004", to: "FR-AM-0004", note: "Programme identity changed. Record identifier migrated to preserve constitutional consistency. FR-MF-* → FR-AM-*. 2026-06-18." },
    { id: "M-006", date: "2024-01-15", field: "programme_panel_added", from: "—", to: "PROGRAMME-PANEL-ADDED", note: "" },
    { id: "M-005", date: "2024-01-15", field: "null_condition_failed", from: "—", to: "NULL-CONDITION-FAILED", note: "" },
    { id: "M-004", date: "2024-01-15", field: "mechanisms_recorded", from: "—", to: "MECHANISMS-RECORDED", note: "" },
    { id: "M-003", date: "2024-01-15", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "" },
    { id: "M-002", date: "2024-01-15", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "" },
    { id: "M-001", date: "2024-01-15", field: "record_created", from: "—", to: "RECORD-CREATED", note: "" }
  ],

  status: "open",
};
