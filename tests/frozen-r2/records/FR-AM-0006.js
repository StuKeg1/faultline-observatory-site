/**
 * FR-AM-0006 — Solid-State Batteries — Commercial Viability for Electric Vehicles
 * Programme: PROG-AM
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

export const FR_AM_0006 = {
  id: "FR-AM-0006",
  programme: "PROG-AM",
  lastProvenanceReview: "2026-12-28",
  provenanceReviewId: "LPR-001-D115",
  provenanceOutcome: "pass_after_correction",
  provenanceRepairStatus: "completed",

  claim: {
    statement: "Solid-state batteries can achieve commercially viable energy density, safety, and cycle life for electric vehicles.",
    shortLabel: "Solid-State Batteries — Commercial Viability for Electric Vehicles",
    openedDate: "2024-01-15",
  },

  instances: [
    {
      id: "IN-001",
      qualifiedEvent: "Laboratory demonstrations — oxide, sulfide, and polymer electrolytes",
      description: "Laboratory work establishes that solid electrolytes can support lithium-ion transport and solid-state cells across oxide, sulfide, and polymer classes. Those classes have different trade-offs in conductivity, stability, processability, and interface behaviour. This is feasibility context rather than evidence that the commercial claim is satisfied: requirements around interfaces, dendrite control, processing, and scale-up remain relevant. This record does not rely on unspecified institution-level assessments or on the unqualified proposition that every commercial threshold was unmet in every laboratory cell.",
      vectors: ["neutral--laboratory-feasibility-established-commercial-conjunction-not-established"],
      date: "2011–20",
      sources: [
        {"citation":"Mauger et al., Materials 12 (2019), 3892","url":"https://doi.org/10.3390/ma12233892","locator":"Newly established supporting reference, not recovered original. Review of polymer, sulfide and oxide electrolyte classes and limitations; commercial polymer EV evidence reserved for separate Normal Record Review.","doi":"10.3390/ma12233892"},
      ],
    },
    {
      id: "IN-002",
      qualifiedEvent: "Toyota, QuantumScape, Solid Power — industrial commitments and claimed milestones",
      description: "Toyota, QuantumScape, and Solid Power made industrial commitments and public milestones. QuantumScape's December 2020 investor materials reported 800+ cycles in single-layer cells, updated to 1,000+ cycles in January 2021; a 2021 independent test by Mobile Power Solutions reported 800+ cycles for QuantumScape single-layer cells under its stated conditions. Neither result is a peer-reviewed Joule paper, and neither demonstrates automotive multi-layer commercial manufacture. The distinction between single-layer cell results and repeatable multi-layer, pouch or prismatic production at yield and cost remains material. These announcements show industrial interest and reported cell-level progress, not a resolved commercial-viability claim.",
      vectors: ["partial--laboratory-cycle-life-demonstrated-manufacturing-scale-up-absent"],
      date: "2020–22",
      sources: [
        { citation: "QuantumScape, performance data presentation, 8 December 2020, Form 8-K Exhibit 99.2", url: "https://www.sec.gov/Archives/edgar/data/1811414/000119312520312743/d789193dex992.htm", locator: "Cycle-life slide: 800+ cycles, single-layer cells" },
        { citation: "QuantumScape, performance data presentation, updated 7 January 2021", url: "https://www.quantumscape.com/wp-content/uploads/2021/10/Data-Launch-Updated-Post-Presentation-20210107-2.pdf", locator: "Slide 20, Battery Life: 1,000+ cycles, single-layer cells" },
        { citation: "QuantumScape, Third-Party Test Results, 27 October 2021", url: "https://www.quantumscape.com/press-release/quantumscape-releases-third-party-test-results/", locator: "Mobile Power Solutions single-layer cell test; 800 cycles under specified conditions" },
        { citation: "QuantumScape, 10-layer battery cell testing data, 16 November 2021", url: "https://www.sec.gov/Archives/edgar/data/1811414/000119312521331451/d266113dex991.htm", locator: "Company-reported multilayer result; separate from independent single-layer testing" },
      ],
    },
    {
      id: "IN-003",
      qualifiedEvent: "Timeline slippage and manufacturing bottlenecks",
      description: "Company timetable revisions indicate that commercialisation has taken longer than early public expectations. Toyota's stated target moved from the early 2020s, for the technology generally, to 2027–28. In July 2024 QuantumScape replaced its manufacturing joint venture with Volkswagen by a licensing agreement with PowerCo. Solid Power's licensing and electrolyte-supply model was already stated in 2021 and is not treated here as a change of strategy. These developments are not retractions of the underlying research, but they do not establish commercial manufacture either. Interface stability, dendrite control, cell architecture, processing, and manufacturing yield are relevant scale-up challenges; this record does not attribute a single, broad obstacle finding to Argonne or Fraunhofer without a source-bounded assessment.",
      vectors: ["partial--progress-confirmed-commercial-threshold-receding"],
      date: "2022–24",
      sources: [
        {"citation":"Toyota, 2017 Tokyo Motor Show speech","url":"https://global.toyota/en/detail/19313569/","locator":"Newly established supporting reference, not recovered original. Early 2020s technology commercialisation objective."},
        {"citation":"Toyota, Media Briefing on Batteries and Carbon Neutrality, 7 September 2021","url":"https://global.toyota/pages/news/images/2021/09/battery/battery_03_en.pdf","locator":"Newly established supporting reference, not recovered original. Q&A on first-half-of-2020s target and HEV route."},
        {"citation":"Toyota, Electrified Technologies — Batteries, 13 June 2023","url":"https://global.toyota/en/newsroom/corporate/39330500.html","locator":"Newly established supporting reference, not recovered original. 2027–28 objective."},
        {"citation":"QuantumScape and PowerCo, 11 July 2024 industrialisation agreement","url":"https://www.quantumscape.com/news/powerco-and-quantumscape-announce-landmark-agreement-to-industrialize-solid-state-batteries","locator":"Newly established supporting reference, not recovered original. Licensing replaces manufacturing joint venture."},
        {"citation":"Solid Power, June 2021 investor presentation, SEC exhibit","url":"https://www.sec.gov/Archives/edgar/data/1844862/000119312521190525/d124653dex993.htm","locator":"Newly established supporting reference, not recovered original. Slide 40, licensing and electrolyte supply model."},
      ],
    },
    {
      id: "IN-004",
      qualifiedEvent: "Toyota sulfide breakthrough claim and initial independent assessment",
      description: "Toyota's June 2023 technical roadmap described a 20% driving-range improvement over its planned performance battery, itself quoted at up to 1,000 km (implying about 1,200 km), and charging in 10 minutes or less, with a stated commercialisation objective of 2027–28. It did not claim 1,200 Wh/L or 1,000+ cycles. Toyota said it had found a technological breakthrough on durability, a company claim not independently verified, and that a mass-production method was still being developed. The roadmap is a company target, not independently verified production or performance evidence, and it does not by itself establish the record's simultaneous commercial energy-density, safety, cycle-life, yield, and cost conjunction.",
      vectors: ["partial--claimed-breakthrough-peer-reviewed-verification-absent"],
      date: "2023–24",
      sources: [
        { citation: "Toyota, Electrified Technologies — Batteries, 13 June 2023", url: "https://global.toyota/en/newsroom/corporate/39330500.html", locator: "All-solid-state development objectives, 2027–28 target, charging and range comparisons" },
        { citation: "Toyota Motor Europe, advanced battery technologies, 4 December 2023", url: "https://newsroom.toyota.eu/toyota-previews-expanded-dedicated-bev-line-up-and-advanced-battery-technologies/", locator: "2027–28 introduction and 10-minute charging target" },
      ],
    },
    {
      id: "IN-005",
      qualifiedEvent: "Chinese manufacturers — CATL, BYD solid-state programmes",
      description: "CATL and BYD have announced or reported development and pilot work on condensed-electrolyte or all-solid-state battery technologies. CATL announced a condensed-electrolyte battery in April 2023. In April 2024 its chief scientist was reported as rating the company's all-solid-state technology at 4 on a 1–9 maturity scale, with small-scale production possible in 2027. In February 2025 BYD's battery CTO was reported as saying it had made 20 Ah and 60 Ah all-solid-state cells on a pilot line in 2024. The all-solid-state statements come from press reports of conference remarks. This is evidence of industrial activity, not of commercial deployment, comparative leadership or a verified path to satisfying this claim.",
      vectors: ["partial--transitional-production-full-solid-state-commercial-threshold-not-yet-met"],
      date: "2023–25",
      sources: [
        { citation: "CATL, CATL launches condensed battery with an energy density of up to 500 Wh/kg, enables electrification of passenger aircrafts, press release, 19 April 2023", url: "https://www.prnewswire.com/in/news-releases/catl-launches-condensed-battery-with-an-energy-density-of-up-to-500-whkg-enables-electrification-of-passenger-aircrafts-301801628.html", locator: "Condensed-state electrolyte description; company claim" },
        { citation: "Yicai Global, CATL Aims to Start Small-Scale Production of All-Solid-State Batteries in 2027, Report Says, 29 April 2024", url: "https://yicaiglobal.com/news/catl-aims-to-start-small-scale-production-of-all-solid-state-batteries-in-2027-report-says", locator: "Wu Kai's reported remarks on maturity level and 2027; second-hand, citing The Paper" },
        { citation: "electrive, BYD has already produced its first solid-state cells, 17 February 2025", url: "https://www.electrive.com/2025/02/17/byd-has-already-produced-its-first-solid-state-cells", locator: "Sun Huajun's reported remarks on 2024 pilot-line cells; second-hand, citing other media" },
      ],
    },
    {
      id: "IN-006",
      qualifiedEvent: "Toyota's first-half-2020s commercialisation objective passes; 2027–28 target restated",
      description: "Toyota's development and production plan for next-generation batteries, including all-solid-state batteries, received METI certification under the Battery Supply Assurance Plan on September 6, 2024. Toyota and Sumitomo Metal Mining announced a joint development agreement for cathode materials for all-solid-state batteries on October 8, 2025. Toyota continues to state a 2027–28 market-launch objective. These are industrial-policy and supply-chain events, not independent validation of commercial vehicle performance, yield, safety, cycle life, or execution certainty. Earlier claims in this instance about Chinese pilot lines, energy density, and supply contracts are removed because this record does not retain a sufficient source basis for them.",
      vectors: ["partial--timeline-elapsed-without-delivery-genuine-progress-continues"],
      date: "2025–26",
      sources: [
        { citation: "Toyota, Next-Generation BEV Battery Development and Production Plan Certified by METI, 6 September 2024", url: "https://global.toyota/en/newsroom/corporate/41100223.html", locator: "Supply Assurance Plan certification; industrial policy, not performance validation" },
        { citation: "Toyota and Sumitomo Metal Mining, Mass Production of Cathode Materials for All-Solid-State Batteries, 8 October 2025", url: "https://www.smm.co.jp/en/news/release/2025/10/002036.html", locator: "Cathode material joint development agreement" },
        { citation: "Toyota and Sumitomo Metal Mining, joint release, Toyota newsroom, 8 October 2025", url: "https://global.toyota/en/newsroom/corporate/43380876.html", locator: "Stated 2027–28 market-launch aim for BEVs with all-solid-state batteries" },
      ],
    },
    {
      id: "IN-007",
      qualifiedEvent: "QuantumScape automated pilot-line ramp and milestone-based PowerCo scale-up programme",
      description: "QuantumScape's 2026 Eagle Line evidence materially advances the manufacturing-scale-up side of the record without satisfying the commercial-viability claim. The company reports that its automated pilot line is producing initial QSE-5 volumes, shipping samples to customers, and achieving greater than 90% uptime on core tools while it works to improve process stability, throughput, quality, and reliability. A July 2026 amendment with Volkswagen's PowerCo restructures the joint programme around milestone-based payments tied to delivery and validation of cells over the following two years. At the same time, QuantumScape's Q2 2026 Form 10-Q continues to describe the company as pre-revenue and explicitly states that commercial success still requires substantial improvements in quality, consistency, reliability, throughput, safety, and cost. This is genuine movement from laboratory demonstration toward repeatable pilot manufacture, but not evidence that solid-state batteries have yet achieved the record's three-threshold conjunction at automotive production scale and commercial cost.",
      vectors: ["partial--automated-pilot-scale-up-progress-commercial-threshold-unmet"],
      date: "2026",
      sources: [
        {
          citation: "QuantumScape Corporation, Form 10-Q for the quarter ended June 30, 2026",
          url: "https://www.sec.gov/Archives/edgar/data/1811414/000119312526316073/qs-20260630.htm",
          locator: "Product Development; Commercialization and Market Focus",
        },
        {
          citation: "QuantumScape Corporation, Form 8-K, July 16, 2026",
          url: "https://www.sec.gov/Archives/edgar/data/1811414/000119312526312381/qs-20260716.htm",
          locator: "Item 1.01 — PowerCo collaboration amendment",
        },
        {
          citation: "QuantumScape, Q2 2026 shareholder letter — Eagle Line Update",
          url: "https://www.sec.gov/Archives/edgar/data/1811414/000119312526312423/qs-ex99_1.htm",
          locator: "Eagle Line Update",
        },
      ],
    },
    {
      id: "IN-008",
      qualifiedEvent: "Contouring a lithium–ceramic interface delays voiding during discharge",
      description: "At 2 MPa and 30 °C, a contoured lithium–ceramic interface raised the discharge current density at which voids began from 0.2 to 2 mA/cm² under matched conditions. In a separate thin-electrolyte laboratory full-cell comparison at 2 MPa and 60 °C, the contoured cell cycled for 50 cycles at 6 mA/cm² discharge and 0.5 mA/cm² charge, while the flat-interface comparator failed on its second charge. The June 2026 preprint already reported the voiding threshold. The first appearance of the full-cell comparison remains unverified. Long service life and commercial manufacturing remain open.",
      vectors: ["PARTIAL"],
      date: "2026-11-23",
      sources: [
        {
          citation: "Zhang, S. et al. (2026), Contouring mitigates voiding at the lithium/ceramic electrolyte interface on discharging solid-state batteries, Nature Energy 11(12), 1747–1757.",
          url: "https://www.nature.com/articles/s41560-026-02172-w",
          doi: "10.1038/s41560-026-02172-w",
          locator: "Discharge voiding threshold and Fig. 7 full-cell comparison. Journal version published 23 November 2026.",
        },
        {
          citation: "Zhang, S. et al. (June 2026), Contouring mitigates voiding at the lithium/ceramic electrolyte interface on discharging solid-state batteries, ChemRxiv v1.",
          url: "https://doi.org/10.26434/chemrxiv.15004316/v1",
          doi: "10.26434/chemrxiv.15004316/v1",
          locator: "Earlier version of the same study. Abstract reports the matched-pressure voiding threshold.",
        },
      ],
    },
    {
      id: "IN-009",
      qualifiedEvent: "A deformable organic cathode supports laboratory cycling at 1 MPa",
      description: "A laboratory solid-state cell using a TAQ organic cathode retained 80.3% of its capacity after 100 cycles at 0.5C and 1 MPa operating stack pressure. The deformable cathode helps maintain contact during cycling. The active loading was 1.8 mg/cm² and fabrication used 375 MPa cold pressing. The September 2025 preprint already reported the headline low-pressure cycling result. Practical loading, cell-level energy density, service life and commercial manufacture remain open.",
      vectors: ["PARTIAL"],
      date: "2026-11-25",
      sources: [
        {
          citation: "Chen, Z. et al. (2026), Low-pressure operation of all-solid-state batteries enabled by an organic electrode, Nature Communications 17, 11793.",
          url: "https://www.nature.com/articles/s41467-026-79379-8",
          doi: "10.1038/s41467-026-79379-8",
          locator: "Fig. 4 for pressure-specific cycling and Methods for active loading and cold pressing. Journal version published 25 November 2026.",
        },
        {
          citation: "Chen, Z. et al. (September 2025), Low-Pressure Operation of All-Solid-State Batteries Enabled by Low-Hardness Creep-Prone Electrodes, ChemRxiv.",
          url: "https://doi.org/10.26434/chemrxiv-2025-0fvvk",
          doi: "10.26434/chemrxiv-2025-0fvvk",
          locator: "Earlier version of the same study. Abstract reports the 1 MPa cycling and 80.3% capacity retention result.",
        },
      ],
    },
    {
      "id": "IN-010",
      "qualifiedEvent": "High-loading all-solid-state lithium–sulfur cathodes",
      "description": "Cho et al. report sulfur-interface treatment enabling about 15 mAh/cm² areal capacity and over 90% sulfur utilization at 15–25 MPa. A cycling configuration retains 82.1% after 500 cycles at 1C; a separate lithium-metal anode test operates at 10 MPa. Above 500 Wh/kg is a projected pouch-cell energy density, not a measured commercial cell result. Full methods were not accessible; joint headline performance on one cell and cell-to-cell uncertainty are not established. Authors developed cells and disclose a provisional patent. No EV-scale safety, cost, manufacture or independently verified joint performance.",
      "vectors": [
        "PARTIAL"
      ],
      "date": "2026-11-20",
      "sources": [
        {
          "citation": "Cho et al., High-loading all-solid-state lithium–sulfur batteries enabled by tailored sulfur–sulfide and sulfur–carbon interfaces, Nature Materials (2026).",
          "url": "https://doi.org/10.1038/s41563-026-02813-1",
          "doi": "10.1038/s41563-026-02813-1",
          "locator": "Publisher abstract, Fig. 3–4 source-data descriptions, competing interests; full methods unavailable."
        }
      ]
    },
    {
      "id": "IN-011",
      "qualifiedEvent": "Reinforced sulfide electrolyte and stress relaxation at sub-MPa pressure",
      "description": "Lee et al. report 73.4% retention after 150 cycles at 2.4 mAh/cm², 0.1C and about 0.3 MPa in a CR2032 coin cell at 25 ± 1 °C. The bare-electrolyte failure comparator is from a separate 1.4 mAh/cm², 0.3C test (Fig. 6d), not this endpoint. Fabrication involves high pressing pressures. Authors report more than five independent cells per key configuration but present representative average or slightly above-average curves. No EV-scale joint energy density, safety, cycle life or manufacturing evidence.",
      "vectors": [
        "PARTIAL"
      ],
      "date": "2026-11-07",
      "sources": [
        {
          "citation": "Lee et al., Coupling electrolyte mechanical reinforcement and interfacial stress relaxation for near-ambient sulfide all-solid-state lithium metal batteries, Nature Communications 17, 12503 (2026).",
          "url": "https://doi.org/10.1038/s41467-026-79393-w",
          "doi": "10.1038/s41467-026-79393-w",
          "locator": "Fig. 6d–f and cell assembly/testing methods."
        }
      ]
    },
    {
      "id": "IN-012",
      "qualifiedEvent": "Osprey — company-reported all-solid-state two-layer cycling",
      "description": "QuantumScape reports 1,000 cycles to 80% retention at 30 °C, 1C/1C, full depth of discharge and about 1 atm stack pressure in a two-layer cell with 5.5 mAh/cm² dry cathode. Unlike QSE-5's liquid catholyte, Osprey uses a solid sulfide catholyte. Separate five-minute charge testing is at 80 °C; up to 1,100 Wh/L is a large-format design projection. First-party unit-cell evidence, not independent automotive multilayer qualification, simultaneous commercial performance or manufacturing economics.",
      "vectors": [
        "PARTIAL"
      ],
      "date": "2026-11-11",
      "sources": [
        {
          "citation": "QuantumScape, Osprey: The Open Solid-State Platform, technical white paper (2026).",
          "url": "https://www.quantumscape.com/blog/osprey-the-open-solid-state-platform",
          "locator": "Long Cycle Life at Low Pressure; Five-Minute Fast Charging; Shifting the Energy-Power Frontier; Next Steps."
        }
      ]
    },
    {"id":"IN-013","qualifiedEvent":"Commercial lithium-metal polymer solid-state EV deployment","description":"Production electric vehicles have used solid lithium-metal polymer batteries since 2011. Bolloré's 2017 report records 3,903 Autolib' Bluecars and more than 220 buses. The solid-state battery roadmap describes polymer operating temperatures of 50–80 °C. Bolloré reports more than 3,000 cycles; this is a company claim, not independently established joint pack performance. Published energy-density figures conflict; no numerical value is admitted. Deployment establishes real manufacture and operation, not the full commercial energy-density, safety and cycle-life conjunction.","vectors":["PARTIAL"],"date":"2011–17","sources":[{"citation":"Bolloré, Business Report 2017","url":"https://www.bollore.com/wp-content/uploads/2018/09/bollore_ra_2017_gb_bag-11-juin.pdf","locator":"p. 30, company cycle-life claim; pp. 32–33, deployment"},{"citation":"A Roadmap for Solid-State Batteries, Advanced Energy Materials (2023)","url":"https://doi.org/10.1002/aenm.202301886","locator":"Section 3.3: polymer operating temperature"},{"citation":"Mauger et al., Materials 12 (2019), 3892","url":"https://doi.org/10.3390/ma12233892","locator":"Polymer EV deployment; energy-density reconciliation unresolved"}]},
    {"id":"IN-014","qualifiedEvent":"Independent BEA-TT investigation of commercial polymer battery bus fires","description":"The October 2024 BEA-TT investigation of two 2022 Paris electric bus fires identifies intercell short circuit and thermal runaway as the most probable cause, linked to incorrectly positioned insulation during manufacture. Fire damage limited the evidence; battery examination took place at the manufacturer. The report attributes the fires to an insulation defect, not the solid electrolyte itself. The manufacturer initiated a recall in May 2022. Investigators describe difficulty extinguishing the fires rapidly and completely. This contests safety for the affected design, not energy density or cycle life, and does not establish a general failure of solid-state batteries.","vectors":["CONTESTING"],"date":"2024-10","sources":[{"citation":"BEA-TT, technical investigation of two Paris electric bus fires, October 2024","url":"https://portail.documentation.developpement-durable.gouv.fr/pub/MPDOUV00265388-rapport-enquete-technique-sur-les-incendies-deux-b.html","locator":"Battery examination, probable cause, recall and fire response"}]},
    {"id":"IN-015","qualifiedEvent":"Low-temperature capacity retention in laboratory solid-state lithium-metal cells","description":"Zheng et al. report that the tested lithium-metal/NCM811 laboratory cells retained 77% of room-temperature capacity at −40°C with the reported solid electrolyte and interface modification. A separate symmetric-cell test at −20°C sustained operation for over 400 hours under the stated test conditions. The symmetric-cell result concerns interface stability and does not establish full-cell cycle life. These results inform cold-operation engineering; they do not establish simultaneous commercially viable EV energy density, safety and cycle life or representative manufacturing yield and cost.","vectors":["PARTIAL"],"date":"2026-12-22","sources":[{"citation":"Zheng et al. (2026), Interfacial Phase Reconstruction by Metal Sulfides Enables Accelerated Ion-Transfer Kinetics in Low-Temperature Solid-State Li Metal Batteries, Advanced Materials.","url":"https://doi.org/10.1002/adma.76216","doi":"10.1002/adma.76216","locator":"Publisher abstract: laboratory-cell capacity retention and separate symmetric-cell result."}]},
    {"id":"IN-016","qualifiedEvent":"Toyota reports production preparation for all-solid-state batteries; durability still to be overcome","description":"On 22 December 2026 Toyota's own media outlet, Toyota Times, reported on briefings held for European and US investors between September and November. Toyota said its all-solid-state battery programme had entered production preparation, including building out production-line processes, and remained on schedule for its previously stated 2027–28 market timeline. Toyota reports reduced cell expansion through proprietary materials and structural engineering. Durability remains an unresolved challenge, although Toyota describes overcoming these challenges as within reach. Toyota expects small initial volumes, with cost a challenge at the start. The report gives no test data, cycle life, energy-density figure, manufacturing yield or named vehicle. This is company-reported programme progress, not independent verification or evidence of commercial delivery.","vectors":["PARTIAL"],"date":"2026-12-22","sources":[{"citation":"Toyota Times, Tech Development at Toyota: Batteries & Powertrains, 22 December 2026","url":"https://toyotatimes.jp/en/toyota_news/toyota_technology_day/003.html","locator":"Sections on all-solid-state batteries and their adoption: durability, production preparation, 2027–28 timeline, small volumes and cost"}]},
  ],

  assessments: [
    // APPEND-ONLY. Do not modify existing entries.
    {
      id: "AS-001",
      date: "2024-01-15",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "The claim has not been satisfied. No solid-state battery has simultaneously demonstrated commercially viable energy density, safety, and cycle life at the manufacturing scale and cost required for EV deployment. Individual thresholds have been approached or met in laboratory settings; the three-threshold conjunction at commercial scale has not. The pressure state is ESCALATING. The field is advancing on genuine engineering problems with substantial industrial investment. The physics is not disputed — ion conduction through solid electrolytes is well understood — and the challenge is engineering and manufacturing scale-up rather than contested science (RM-001): laboratory milestones continue to be met and industrial commitment continues to grow (INST-002, INST-005), but the three-threshold conjunction at commercial manufacturing scale and cost has not been demonstrated, and announced delivery timelines have consistently receded rather than been met (INST-003).",
      assessorNote: null,
    },
    {
      id: "AS-002",
      date: "2026-06-27",
      pressureState: "escalating",
      verificationStage: "VS-03",
      summary: "INST-006 sustains the ESCALATING state identified at AS-001 rather than advancing or collapsing it. The 2025 commercial target already flagged as superseded at IN-003 has now genuinely elapsed without a solid-state EV reaching production, which removes any ambiguity about whether that particular date might still be met. At the same time, the evidence does not support reclassifying this record toward the PROG-AM collapse dynamic (CM-001 elsewhere in the corpus): government production approval for the underlying technology, a named material-supply joint venture with a defined 2027 facility start date, and continuing — if uneven — progress from Chinese manufacturers are all genuine engineering and industrial advances, not disputed physics or failed replication. The pattern remains exactly what RM-001 describes: laboratory and component-level milestones continue to be met while full commercial-scale, three-threshold delivery continues to recede. Verification stage advances to VS-03 (Audit): the underlying technology has now cleared a formal government regulatory/production-approval review, the first independent scrutiny event in this record's history — though this is approval of the technology rather than independent replication of Toyota's specific performance claims (IN-004), which remains unverified in peer-reviewed form. OQ-002's procedural question (whether dated attractors warrant scheduled re-entry) is now reinforced by direct example: this record's own dated attractor target has elapsed.",
      assessorNote: "Sources: Toyota Motor Corporation newsroom (Oct 8, 2025); Electrek (Oct 30, 2025); evxl.co reporting on the Japan Mobility Show (Nov 9, 2025); Shanghai Metals Market solid-state battery industry tracking (Nov 2025); Solid-State Battery Scoreboard 2025–2026 (Feb 2026). Verified directly via web search during RELEASE-004 / TRIAL-001, 2026-06-27.",
    },
    {
      id: "AS-003",
      date: "2026-08-29",
      pressureState: "escalating",
      verificationStage: "VS-03",
      summary: "IN-007 sustains ESCALATING / VS-03. QuantumScape's automated Eagle Line, customer sample shipments, and milestone-based PowerCo programme are stronger evidence of industrialization than the earlier single-layer and prototype milestones in this record. They directly bear on RM-001 because the work is now testing repeatable manufacturing processes rather than only electrochemical performance. But the same primary filings explicitly preserve the unresolved commercial gap: QuantumScape remains pre-revenue, the line is still a pilot facility, and quality, consistency, reliability, throughput, safety, and cost remain development requirements. No evidence reviewed in this pass demonstrates a production EV battery meeting energy density, safety, and cycle-life requirements simultaneously at commercial manufacturing yield and cost. The attractor therefore remains future operational deployment rather than pilot-line progress.",
      assessorNote: "Record Review 2026-08-29. Primary evidence: QuantumScape Q2 2026 Form 10-Q; July 16, 2026 Form 8-K covering the PowerCo amendment; Q2 2026 shareholder letter Eagle Line update. Provenance captured directly on IN-007 under PA-004.",
    },
    {
      id: "AS-004",
      date: "2026-08-29",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "Classification correction following bounded source review. ESCALATING is retained, but the current Verification Stage returns from VS-03 to VS-02. AS-002 advanced the record to VS-03 because a Japanese government event was characterised as a regulatory/production-approval review providing independent scrutiny of the technology. The underlying event was instead METI certification, on September 6, 2024, of Toyota’s battery development and production plan under the Battery Supply Assurance Plan. That industrial-policy certification supports the reality and seriousness of Toyota’s programme, but it does not independently audit Toyota’s claimed solid-state battery performance, manufacturing yield, safety, cycle life, energy density, or commercial viability. The later Sumitomo Metal Mining agreement and the 2026 QuantumScape pilot-line evidence likewise strengthen the industrialisation trajectory without supplying the independent claim-level scrutiny required for VS-03. This stage correction is epistemic: it corrects the Observatory’s earlier classification rationale and does not represent deterioration in the technology or a change in the ESCALATING pressure state.",
      assessorNote: "Bounded FR-AM-0006 VS-03 Classification Review, 2026-08-29. Primary source basis: Toyota Motor Corporation, Sep. 6, 2024, METI certification of battery development and production plan under the Battery Supply Assurance Plan; Toyota/Sumitomo Metal Mining, Oct. 8, 2025, cathode-material mass-production development agreement. AS-002 and AS-003 are preserved as historical assessments; AS-004 supersedes their current-stage conclusion without rewriting them.",
    },
    {
      id: "AS-005",
      date: "2026-09-21",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "LPR-001-D23 corrects the source characterisation of IN-001 through IN-006 while preserving IN-007, whose primary-source evidence remains valid. The correction removes the purported QuantumScape Joule paper, unsupported Toyota performance parameters, unbounded institution-level attributions, and unsupported Chinese production, pilot, and supply-chain claims. The surviving evidence still supports ESCALATING: there is continuing laboratory, industrial-policy, supply-chain, and pilot-line activity, but no evidence in this review establishes the claim's simultaneous energy-density, safety, cycle-life, manufacturing-yield, and cost conjunction. VS-02 is retained because the corrected industrial and company evidence does not supply independent claim-level technical scrutiny. Toyota's 2027–28 timing remains a stated company objective, not a verified delivery event.",
      assessorNote: "Bounded provenance correction, LPR-001-D23, 2026-09-21. IN-001–IN-006 reconstructed to the retained source basis; IN-007 preserved unchanged. This assessment supersedes neither historical entries nor the stated company roadmap; it records the current evidentiary boundary.",
    },
    {"id":"AS-006","date":"2026-12-24","pressureState":"escalating","verificationStage":"VS-03","summary":"Heated polymer solid-state batteries fall within the unchanged claim's scope. IN-013 establishes production and operational deployment but not simultaneous commercially viable energy density, safety and cycle life. IN-014 independently scrutinises safety in actual commercial systems. ESCALATING remains warranted because industrial and technical progress continues alongside unresolved combined performance and commercial constraints. FRAGMENTING is not warranted: the evidence qualifies a single unchanged conjunction rather than establishing divergent claim trajectories. VS-03 (Audit) is assigned with medium confidence under the July 2026 Legacy VS Assignment Review, which requires independent scrutiny of the claim, method, comparison or measurement meaning. IN-014 supplies independent technical scrutiny of a material claim dimension rather than company demonstrations or policy certification. Unlike AS-004 and AS-005, the admitted corpus now includes an independent accident investigation of operational systems, with explicit causal and evidential limitations. VS-02 is the strongest alternative because examination occurred at the manufacturer and scrutiny is safety-specific, not a full conjunction audit. VS-05 is not warranted because neither deployment nor the investigation establishes operational satisfaction of the combined thresholds. This is newly admitted historical evidence, not a new 2026 scientific event.","assessorNote":"Normal Record Review #414, 2026-12-24. Independently reviewed and ratified by Stuart Kegel. Medium confidence in VS-03. AS-001–005 preserved."},
  ],

  mechanisms: [
    {
      id: "RM-001",
      type: "RESISTANCE MECHANISM",
      description: "Manufacturing scale-up gap. Solid-state battery performance demonstrated in single-layer laboratory cells does not automatically translate to multi-layer pouch or prismatic cells manufactured at commercial yield and cost. Interface resistance, mechanical stress during cycling, and dendrite formation at the solid electrolyte interface scale nonlinearly with cell size and layer count. This is an engineering scale-up problem rather than a physics problem: the phenomena are understood; the manufacturing solutions are not yet fully developed. The resistance mechanism is standard engineering scale-up challenge — not a fundamental physical obstacle, but a practical barrier that requires iteration across materials, cell design, and manufacturing process simultaneously. Commercial lithium-metal polymer EV deployment (IN-013) shows that industrial manufacture and operation are possible for one heated architecture. It does not establish the full energy-density, safety and cycle-life conjunction at commercial yield and cost.",
    },
    {
      id: "BN-001",
      type: "BOTTLENECK",
      description: "\"Commercially viable\" lacks agreed simultaneous threshold specification. The claim requires energy density, safety, and cycle life simultaneously at commercial cost. Industry thresholds for each individual dimension exist (approximately), but no agreed standard specifies what \"commercially viable\" means when all three are measured together at manufacturing scale and cost. A cell meeting 400 Wh/kg at $150/kWh with 800 cycles may satisfy some commercial definitions and not others. The threshold bottleneck is less severe here than in previous threshold-dispute cases (FR-BT-0001, FR-QE-0007) because the industry has relatively concrete requirements driven by EV economics — but the conjunction is not formally standardised. This is a threshold dispute bottleneck, not a measurement validity bottleneck: the measurements are direct and reliable; the passing score for the conjunction is not formally agreed.",
    },
    {
      id: "AT-001",
      type: "ATTRACTOR",
      description: "Production EV deployment with solid-state polymer batteries has already occurred. The remaining attractor is independently scrutinised evidence that a production EV meets the full energy-density, safety and cycle-life conjunction at commercially viable manufacturing yield and cost. Toyota's 2027–28 objective remains a monitored company timetable, not proof of delivery. Any resulting state or stage change requires governed reassessment.",
    }
  ],

  lineage: {
    items: [
    { year: "1990s–2010", text: "Solid-state electrolyte research established. Ceramic, sulfide, and polymer electrolytes demonstrated in laboratory cells. Performance below commercial thresholds; fundamental materials science advanced." },
    { year: "2017–20", text: "Industrial interest intensifies. Toyota, Samsung, and others announce major solid-state programmes. Venture capital and OEM investment grows substantially." },
    { year: "2020–22", text: "Reported single-layer cycle milestones and industrial commitments. QuantumScape reported 800+ cycles in its December 2020 investor materials, updated to 1,000+ cycles in January 2021; Mobile Power Solutions reported 800+ cycles in independent 2021 testing under stated conditions. These did not demonstrate commercial multi-layer manufacture." },
    { year: "2022–24", text: "Commercialisation targets and manufacturing approaches evolve. Toyota states a 2027–28 all-solid-state vehicle objective; engineering scale-up questions remain open." },
    { year: "2025–26", text: "METI certification and material-development agreement. Toyota’s development and production plan was METI-certified in 2024, and Toyota/Sumitomo Metal Mining announced cathode-material development in 2025; both indicate programme activity, not claim-level commercial validation." }
    ],
    relatedRecords: [],
  },

  openQuestions: [
    {
      id: "OQ-001",
      question: "The PROG-AM diagnosis is now qualified: it applies to physically disputed claims, not to engineering-threshold claims. Does this mean PROG-AM contains two structurally distinct claim sub-populations that should eventually be tracked separately, or is the programme's container relationship sufficient for current purposes?",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-002",
      question: "FR-AM-0006 has an approximately dated company objective (Toyota 2027–28), following FR-BT-0004's 2026 NHS-Galleri timeline. Does this warrant a procedural note — a way for the Observatory to flag records for scheduled re-entry when a dated evidence event approaches?",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-003",
      question: "How should company roadmaps and public technical briefings be classified when they supply industrial orientation but not independently verified commercial performance? Is commercial anticipatory evidence the appropriate category rather than a collapse mechanism?",
      raisedDate: "2024-01-15",
    }
  ],

  realizationNotes: [
    {
      id: "REN-001",
      note: "Realization currently depends on manufacturing-process scale-up for solid-state cells, distinct from the underlying electrolyte and cell-chemistry evidence.",
      conflation: null,
      raisedDate: "2026-07-08",
      status: "open",
      closedDate: null,
      closedNote: null,
    }
  ],

  mutationLog: [
    {"id":"M-044","date":"2026-12-28","field":"evidence_correction","from":"IN-005: no cited source; 2027 all-solid-state target not supported","to":"IN-005: three cited sources; reported CATL and BYD all-solid-state activity; date range 2023–25","note":"Normal Record Review #431. Operator-approved wording, sources and date range. The unsupported semi-solid reference is removed. The all-solid-state statements are second-hand press reports. No assessment, vector, state or stage change; ESCALATING / VS-03 and the LPR-001-D115 marker retained. Receipt: docs/reviews/FR-AM-0006-ISSUE-431-2026-12-28.json."},
    {"id":"M-043","date":"2026-12-28","field":"reference_corrected","from":"IN-009: November 2025 preprint","to":"IN-009: September 2025 preprint","note":"Operator-approved D115 follow-up. The Crossref record gives a posting date of 17 September 2025. Follow-up checks also confirmed the preprint statements in IN-008 and IN-009 and the IN-010 patent disclosure. No assessment, vector, state or stage change; ESCALATING / VS-03 and the LPR-001-D115 marker retained. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-042","date":"2026-12-28","field":"instance_appended","from":"IN-015","to":"IN-016","note":"Normal Record Review #427. Operator-approved instance-only admission of a company progress report. No assessment, state or stage change. Receipt: docs/reviews/FR-AM-0006-ISSUE-427-2026-12-28.json."},
    {"id":"M-041","date":"2026-12-28","field":"provenance_review","from":"LPR-001-D83","to":"LPR-001-D115","note":"Legacy provenance review of IN-001–IN-015 passed after operator-approved bounded corrections. IN-005 remains without a source; IN-010 and IN-015 verified at abstract level; earlier-version preprints cited in IN-008 and IN-009 not reached. No new evidence admitted. ESCALATING / VS-03 unchanged. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-040","date":"2026-12-28","field":"provenance_enriched","from":"IN-002, IN-006, IN-008, IN-009 and IN-011: incomplete source references","to":"Primary sources added to IN-002 and IN-006; journal volume and page or article numbers added to IN-008, IN-009 and IN-011","note":"Operator-approved D115 provenance enrichment. IN-011 is no longer an article in press. No assessment, vector, state or stage change; ESCALATING / VS-03 retained. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-039","date":"2026-12-28","field":"reference_corrected","from":"Lineage 2017–20: QuantumScape founded","to":"Lineage 2017–20: founding phrase removed","note":"Operator-approved D115 bounded correction. QuantumScape's 2022 Form 10-K/A states that it was founded in 2010. No assessment, vector, state or stage change; ESCALATING / VS-03 retained. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-038","date":"2026-12-28","field":"reference_corrected","from":"IN-006 title: 2025 production target and renewed delay reports","to":"IN-006 title: first-half-2020s commercialisation objective and restated 2027–28 target","note":"Operator-approved D115 bounded correction. The retained sources do not support the earlier title. Description and vector unchanged. No assessment, vector, state or stage change; ESCALATING / VS-03 retained. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-037","date":"2026-12-28","field":"reference_corrected","from":"IN-004: stated 1,200 km target and durability as continuing development work","to":"IN-004: derived range and company-claimed durability breakthrough, with mass production in development","note":"Operator-approved D115 bounded correction to match the cited June 2023 Toyota page. No assessment, vector, state or stage change; ESCALATING / VS-03 retained. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-036","date":"2026-12-28","field":"reference_corrected","from":"IN-002 and lineage 2020–22: more than 1,000 cycles in December 2020 materials","to":"IN-002 and lineage 2020–22: 800+ cycles in December 2020, updated to 1,000+ in January 2021","note":"Operator-approved D115 bounded correction to match QuantumScape's December 2020 Form 8-K and its January 2021 updated presentation. No assessment, vector, state or stage change; ESCALATING / VS-03 retained. Receipt: docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json."},
    {"id":"M-035","date":"2026-12-26","field":"instance_appended","from":"IN-014","to":"IN-015","note":"Post-Scout flag 2026-12-26-03: operator decision INSTANCE and separate implementation authorisation. Assessment, state and stage preserved. Receipt: docs/reviews/SCOUT-2026-12-26-APPROVED-INSTANCES.json."},
    {"id":"M-034","date":"2026-12-24","field":"assessment_issued","from":"AS-005 / ESCALATING / VS-02","to":"AS-006 / ESCALATING / VS-03","note":"Normal Record Review #414. Append reassessment; medium confidence. Receipt: docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json."},
    {"id":"M-033","date":"2026-12-24","field":"editorial_correction","from":"AT-001: future deployment framing","to":"AT-001: full conjunction remains open","note":"Normal Record Review #414. Reconcile attractor. Receipt: docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json."},
    {"id":"M-032","date":"2026-12-24","field":"editorial_correction","from":"RM-001: prior scale-up framing","to":"RM-001: past deployment acknowledged","note":"Normal Record Review #414. Reconcile manufacturing gap. Receipt: docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json."},
    {"id":"M-031","date":"2026-12-24","field":"editorial_correction","from":"IN-001: neutral--laboratory-feasibility-established-no-commercial-threshold-met","to":"IN-001: neutral--laboratory-feasibility-established-commercial-conjunction-not-established","note":"Normal Record Review #414. Qualify laboratory feasibility vector. Receipt: docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json."},
    {"id":"M-030","date":"2026-12-24","field":"instance_appended","from":"IN-013","to":"IN-014","note":"Normal Record Review #414. Admit independent safety investigation; CONTESTING, safety only. Receipt: docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json."},
    {"id":"M-029","date":"2026-12-24","field":"instance_appended","from":"IN-012","to":"IN-013","note":"Normal Record Review #414. Admit historical deployment; PARTIAL. Receipt: docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json."},
    {"id":"M-028","date":"2026-12-24","field":"editorial_correction","from":"IN-003: Solid Power strategy-change assertion and unqualified Toyota timetable","to":"IN-003: source-bounded timetable and licensing descriptions","note":"Issue #411, operator-authorised independent review correction. D83/M-021 finding of no confirmed discrepancy is superseded for IN-003: Solid Power strategy change was unsupported; Toyota earlier target was technology-general. Newly established references, not recovered originals. M-021 and all assessments preserved; ESCALATING / VS-02 unchanged."},
    {"id":"M-027","date":"2026-12-24","field":"provenance_enriched","from":"IN-001: no structured sources","to":"IN-001: Mauger et al. 2019 supporting reference","note":"Issue #411, operator-authorised provenance enrichment. Newly established reference, not recovered original. Description and vector unchanged; commercial polymer EV evidence reserved for separate Normal Record Review. No assessment, state or stage change."},
    {
      "id": "M-026",
      "date": "2026-12-18",
      "field": "instance_appended",
      "from": "IN-011",
      "to": "IN-012",
      "note": "November Scout recovery flag 2026-11-14-05; operator approved INSTANCE ONLY and separately authorised implementation on 2026-12-18 (“Approved and proceed”). No assessment, state, stage, claim, mechanisms or open questions changed. Receipt: docs/reviews/SCOUT-NOVEMBER-2026-RECOVERY.json."
    },
    {
      "id": "M-025",
      "date": "2026-12-18",
      "field": "instance_appended",
      "from": "IN-010",
      "to": "IN-011",
      "note": "November Scout recovery flag 2026-11-14-04; operator approved INSTANCE ONLY and separately authorised implementation on 2026-12-18 (“Approved and proceed”). No assessment, state, stage, claim, mechanisms or open questions changed. Receipt: docs/reviews/SCOUT-NOVEMBER-2026-RECOVERY.json."
    },
    {
      "id": "M-024",
      "date": "2026-12-18",
      "field": "instance_appended",
      "from": "IN-009",
      "to": "IN-010",
      "note": "November Scout recovery flag 2026-11-21-06; operator approved INSTANCE ONLY and separately authorised implementation on 2026-12-18 (“Approved and proceed”). No assessment, state, stage, claim, mechanisms or open questions changed. Receipt: docs/reviews/SCOUT-NOVEMBER-2026-RECOVERY.json."
    },
    { id: "M-023", date: "2026-11-28", field: "instance_appended", from: "IN-008", to: "IN-009", note: "Normal Record Review of flag 2026-11-28-03. Instance-only admission of Chen et al. merged on 28 November before operator approval; retention ratified by the operator on 5 December 2026 as partial evidence on low operating pressure in a laboratory cell. Scout publication-window hold retained. AS-005 remains ESCALATING / VS-02." },
    { id: "M-022", date: "2026-11-28", field: "instance_appended", from: "IN-007", to: "IN-008", note: "Normal Record Review of flag 2026-11-28-02. Instance-only admission of Zhang et al. merged on 28 November before operator approval; retention ratified by the operator on 5 December 2026 as partial evidence on discharge voiding and laboratory full-cell performance. Scout publication-window hold retained. AS-005 remains ESCALATING / VS-02." },
    { id: "M-021", date: "2026-11-20", field: "provenance_review", from: "LPR-001-D51", to: "LPR-001-D83", note: "Third-cycle bounded provenance review of IN-001–IN-007. Seven instances examined against accessible primary institutional, company, regulator and SEC evidence, with structured attribution added only for IN-002, IN-004 and IN-006. IN-001 and IN-005 remain bounded background/industrial-activity summaries without invented precise source attribution; IN-003 is supported by dated company roadmap and manufacturing evidence; IN-007 SEC filings checked. No confirmed material discrepancy or newly admitted evidence. Some original full-text and broad background chains remain inaccessible or nonspecific. ESCALATING / VS-02 unchanged; outcome verified / not_required." },
    {"id":"M-020","date":"2026-10-24","field":"editorial_correction","from":"ATTRACTOR wording assigned a governed institutional consequence directly to the future evidence event","to":"ATTRACTOR wording preserves the evidence route while reserving State, Stage, verdict or reopening consequences to governed assessment","note":"Operator-authorised A4 institutional-authority consistency repair. Correct AT-001 explanatory wording only; no new evidence, scientific threshold, evidence target, Pressure State, Verification Stage, assessment or ATTRACTOR identity changed. This repair is independent of the closed ATTRACTOR taxonomy v2 FAIL. Receipt: docs/reviews/A4-INSTITUTIONAL-AUTHORITY-CONSISTENCY-REPAIR-2026-10-24.json."},
    {"id":"M-019","date":"2026-10-19","field":"reference_corrected","from":"Generic historical assessment targets retained without structured links","to":"Reviewed associations: M-009 → AS-002; M-013 → AS-003; M-015 → AS-004","note":"Operator-approved bounded metadata correction. Add source-backed associations in assessmentMutationReferences.js; preserve all original mutations, dates, assessments and current stage/state. This is not a new assessment or evidence admission. Receipt: docs/reviews/LEGACY-ASSESSMENT-REFERENCE-CORRECTION-2026-10-19.md."},
    { id: "M-018", date: "2026-10-15", field: "provenance_review", from: "LPR-001-D23", to: "LPR-001-D51", note: "Second-cycle Legacy Provenance Review completed as PASS across all seven existing evidence instances. Underlying sources and claim representation verified; existing structured provenance is sufficient and no unverifiable attribution was introduced. No factual, interpretive, attribution, or verification-stage discrepancy identified. No genuinely new scientific evidence admitted or flagged for Normal Record Review. Canonical outcome verified / not_required; Pressure State and Verification Stage unchanged." },
    { id: "M-017", date: "2026-09-21", field: "provenance_repair", from: "IN-001–IN-006 contained overbroad, misattributed, or insufficiently sourced claims", to: "IN-001–IN-006 reconstructed to a bounded retained-source basis; AS-005 issued; IN-007 preserved", note: "LPR-001-D23 completed. Corrected QuantumScape's 2021 independent-test characterisation, Toyota's June 2023 roadmap parameters, unbounded Argonne/Fraunhofer attribution, and unsupported Chinese production, pilot, and supply-chain assertions. State remains ESCALATING and current verification stage remains VS-02; no new evidence admitted." },
    {"id":"M-016","date":"2026-09-06","field":"description_restored","from":"Legacy ingestion cutoffs: mechanisms:RM-001, mechanisms:BN-001, mechanisms:AT-001","to":"Source-restored complete descriptions","note":"Editorial Correction (GP-001), RENDER-PILOT-001 content restoration: restored RM-001, BN-001, AT-001 from FR_MF_0006_solid_state_batteries_EV.html (Drive file 1C8JlUzn2qBeHOncW6vAxA98w5g0Qcnju). Each damaged value was a verified prefix of the recovered source after the existing FR-MF to FR-AM identifier migration. Restored the omitted remainder using the original converter text normalization; no inferred completion. Existing later corrections retained. Restoration recovers historical wording and does not reaffirm it as the current assessment. Assessments, evidence instances, open questions, claim, status and rendering eligibility unchanged. Source hashes and field receipt: docs/reviews/render-pilot-content-restoration.json; current-assessment compatibility review: docs/reviews/RENDER-PILOT-001-CONTENT-RESTORATION.md."},
    // APPEND-ONLY. Newest first.
    { id: "M-015", date: "2026-08-29", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "AS-004 issued after bounded VS-03 Classification Review. Pressure state ESCALATING retained; Verification Stage corrected from VS-03 to VS-02 because METI supply-plan certification is not independent claim-level technical audit." },
    { id: "M-014", date: "2026-08-29", field: "editorial_correction", from: "IN-006 / lineage government production approval wording", to: "METI development-and-production-plan certification wording", note: "Editorial Correction: replaced the unsupported October 7, 2025 government production-approval characterisation with the substantiated September 6, 2024 METI certification of Toyota’s battery development and production plan; clarified the separate October 8, 2025 Sumitomo material-development agreement. Evidentiary direction unchanged." },
    { id: "M-013", date: "2026-08-29", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "AS-003 issued after bounded FR-AM-0006 Record Review. Pressure state ESCALATING and VS-03 sustained; IN-007 does not meet the commercial-operation attractor." },
    { id: "M-012", date: "2026-08-29", field: "instance_added", from: "—", to: "IN-007", note: "PA-004 operational provenance trial: QuantumScape automated pilot-line scale-up evidence admitted with canonical sources[] captured at admission." },
    { id: "M-011", date: "2026-07-09", field: "description_reordered", from: "—", to: "DESCRIPTION-REORDERED", note: "Editorial Correction (GP-001): IN-001, IN-003, IN-006 descriptions reordered per EP-001 — existing closing synthesis sentence moved to opening, no wording added or removed." },
    { id: "M-010", date: "2026-07-08", field: "realization_note_added", from: "—", to: "REN-001", note: "realizationNotes field added to schema. REN-001: manufacturing-process scale-up distinguished from underlying electrolyte/cell-chemistry evidence. Corpus Review — Realization Note Candidates (v2)." },
    { id: "M-009", date: "2026-06-27", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "ASSESSMENT-002 issued. Pressure state: ESCALATING (sustained). Triggering instance: INST-006. Part of RELEASE-004 / TRIAL-001." },
    { id: "M-008", date: "2026-06-27", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "INST-006 added (2025 timeline window elapsed; 2027–28 target reaffirmed amid renewed delay reports)." },
    { id: "M-007", date: "2026-06-18", field: "record_id_migrated", from: "FR-MF-0006", to: "FR-AM-0006", note: "Programme identity changed. Record identifier migrated to preserve constitutional consistency. FR-MF-* → FR-AM-*. 2026-06-18." },
    { id: "M-005", date: "2024-01-15", field: "diagnosis_bounded", from: "—", to: "DIAGNOSIS-BOUNDED", note: "" },
    { id: "M-004", date: "2024-01-15", field: "mechanisms_recorded", from: "—", to: "MECHANISMS-RECORDED", note: "" },
    { id: "M-003", date: "2024-01-15", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "" },
    { id: "M-002", date: "2024-01-15", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "" },
    { id: "M-001", date: "2024-01-15", field: "record_created", from: "—", to: "RECORD-CREATED", note: "" }
  ],

  status: "open",
};
