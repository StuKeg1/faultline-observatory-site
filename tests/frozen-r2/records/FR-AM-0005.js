/**
 * FR-AM-0005 — Room-Temperature Superconductivity — Reproducibility Under Laboratory Conditions
 * Programme: PROG-AM
 * Converted from HTML record by convert-records.js
 *
 * Constitutional rules:
 * - assessments[] is append-only; currentAssessment is DERIVED, never stored here
 * - mutationLog[] is append-only, newest first
 * - Transition Feed is DERIVED from assessments where pressureState changed
 */

export const FR_AM_0005 = {
  id: "FR-AM-0005",
  programme: "PROG-AM",
  lastProvenanceReview: "2026-12-06",
  provenanceReviewId: "LPR-001-D99",
  provenanceOutcome: "discrepancies_corrected",
  provenanceRepairStatus: "completed",

  claim: {
    statement: "A room-temperature superconductor can be produced under reproducible laboratory conditions.",
    shortLabel: "Room-Temperature Superconductivity — Reproducibility Under Laboratory Conditions",
    openedDate: "2024-01-15",
  },

  instances: [
    {
      id: "IN-001",
      qualifiedEvent: "Ranga Dias / University of Rochester — carbonaceous sulfur hydride and lutetium hydride claims",
      description: "Ranga Dias and collaborators reported near-room-temperature superconductivity in carbonaceous sulfur hydride (CSH) in 2020 and a room-temperature transition in nitrogen-doped lutetium hydride in 2023. Both Nature papers were later retracted. The CSH retraction cited non-standard, inadequately disclosed background subtraction that undermined confidence in the magnetic-susceptibility data; the authors disputed the retraction. The lutetium-hydride retraction cited unresolved concerns about the reliability of the data and the provenance of the material. These are serious source-integrity failures, but the retraction notices do not themselves establish that both datasets were falsified or that both cases were formal findings of research misconduct. Neither claim provides independently reproduced evidence for this record's proposition.",
      vectors: ["contesting--both-claims-retracted-data-integrity-and-provenance-concerns"],
      date: "2020–23",
      sourceReference: "Nature retraction notices for CSH (2022) and nitrogen-doped lutetium hydride (2023)",
      sources: [
        {
          "citation": "Nature, ‘Retraction Note: Room-temperature superconductivity in a carbonaceous sulfur hydride’ (2022)",
          "locator": "Undisclosed non-standard background subtraction and loss of confidence in magnetic-susceptibility data",
          "doi": "10.1038/s41586-022-05294-9",
          "url": "https://www.nature.com/articles/s41586-022-05294-9"
        },
        {
          "citation": "Nature, ‘Retraction Note: Evidence of near-ambient superconductivity in a N-doped lutetium hydride’ (2023)",
          "locator": "Unresolved reliability and material-provenance concerns",
          "doi": "10.1038/s41586-023-06774-2",
          "url": "https://www.nature.com/articles/s41586-023-06774-2"
        }
      ],
    },
    {
      id: "IN-002",
      qualifiedEvent: "LK-99 — rapid global replication attempt and failure",
      description: "A South Korean team posted preprints claiming that LK-99, a copper-substituted lead-apatite material, was a room-temperature ambient-pressure superconductor. The claim prompted unusually rapid international replication attempts. Subsequent experimental and theoretical work did not confirm a superconducting transition or zero resistance in LK-99. Apparent partial levitation was not sufficient evidence of a Meissner effect, and impurity and magnetic explanations were investigated as alternatives; the record does not assign a single universal cause to every video or sample. LK-99 is therefore strong candidate-specific negative evidence: the claimed material did not yield independently reproduced room-temperature superconductivity.",
      vectors: ["contesting--global-replication-attempt-definitive-null"],
      date: "Jul–Aug 2023",
      sourceReference: "Guo, Li and Jia (2023), LK-99-like sample tests; Kumar et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis",
      sources: [
        { citation: "Guo, Li and Jia, ‘Ferromagnetic half levitation of LK-99-like synthetic samples’, Science China Physics, Mechanics & Astronomy 66, 107411 (2023)", url: "https://link.springer.com/article/10.1007/s11433-023-2201-9", doi: "10.1007/s11433-023-2201-9", locator: "Primary LK-99-like sample measurements: soft ferromagnetism explains half levitation; neither Meissner effect nor zero resistance observed in the tested samples" },
        { citation: "Kumar et al., ‘Absence of Superconductivity in LK-99 at Ambient Conditions’, ACS Omega 8 (2023), 41737–41743", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10633996/", doi: "10.1021/acsomega.3c06096", locator: "Independent experimental LK-99-like sample characterisation; no superconductivity in the authors’ tested material" },
        { citation: "Nature, ‘LK-99 isn’t a superconductor — how science sleuths solved the mystery’ (2023)", url: "https://www.nature.com/articles/d41586-023-02585-7", locator: "Secondary account of independent replication and explanations for the reported anomalies; not a primary study" },
      ],
    },
    {
      id: "IN-003",
      qualifiedEvent: "High-pressure hydride superconductors — confirmed reproducibility below room temperature",
      description: "High-pressure hydrides provide the strongest established route toward very high transition temperatures. H₃S was reported near 203 K under megabar pressure in 2015, and LaH₁₀ was reported near 250–260 K under comparable extreme pressure in 2019; subsequent experimental work supports superconducting behaviour in these hydride systems. They demonstrate that very high-temperature superconductivity is physically attainable under extreme compression, while remaining below conventional room temperature and far from ambient-pressure operation. This is partial supportive context for the claim's feasibility, not evidence that a room-temperature superconductor has been reproducibly produced under laboratory conditions.",
      vectors: ["partial--reproducible-but-below-threshold"],
      date: "2015–19",
      sourceReference: "Drozdov et al. (2015) H₃S; Drozdov et al. (2019) and Somayazulu et al. (2019) LaH₁₀",
      sources: [
        { citation: "Drozdov et al., ‘Conventional superconductivity at 203 kelvin at high pressures in the sulfur hydride system’, Nature 525 (2015)", doi: "10.1038/nature14964", url: "https://www.nature.com/articles/nature14964", locator: "H₃S high-pressure transition" },
        { citation: "Somayazulu et al., ‘Evidence for superconductivity above 260 K in lanthanum superhydride at megabar pressures’, Physical Review Letters 122 (2019)", doi: "10.1103/PhysRevLett.122.027001", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.122.027001", locator: "LaH₁₀ high-pressure evidence" },
        { citation: "Drozdov et al., ‘Superconductivity at 250 K in lanthanum hydride under high pressures’, Nature 569, 528–531 (2019)", doi: "10.1038/s41586-019-1201-8", url: "https://www.nature.com/articles/s41586-019-1201-8", locator: "Independent 2019 lanthanum-hydride study already named in sourceReference; near 250 K under extreme pressure" },
      ],
    },
    {
      id: "IN-004",
      qualifiedEvent: "Community methodological response — reproducibility standards tighten",
      description: "The Dias retractions and LK-99 episode prompted intensive methodological scrutiny of extraordinary superconductivity claims. Published commentary and replication work emphasise the need to distinguish resistive transitions from convergent superconducting evidence, to disclose analysis choices and sample provenance, and to enable independent reproduction. The audit did not substantiate a 2023 Nature or Physical Review Letters institutional rule requiring a fixed universal trio of zero resistance, Meissner evidence and specific-heat anomaly in every claim. This instance is therefore limited to the documented methodological lesson: a credible room-temperature claim requires transparent primary measurements and independent replication, with the appropriate corroborating evidence assessed in context.",
      vectors: ["neutral--methodological-scrutiny-and-replication-expectation"],
      date: "2023",
      sourceReference: "Nature Physics editorial, ‘Party like it’s LK-99’ (2023), and independent LK-99 sample tests (IN-002)",
      sources: [
        { citation: "Nature Physics, ‘Party like it’s LK-99’, 19, 1222 (2023), editorial", url: "https://www.nature.com/articles/s41567-023-02225-x", doi: "10.1038/s41567-023-02225-x", locator: "Editorial on public scrutiny, preprints and community testing of LK-99; not a binding journal policy or a universal three-signature rule" },
      ],
    },
    {
      id: "IN-005",
      qualifiedEvent: "Post-LK-99 landscape — no credible room-temperature superconductivity claim survives",
      description: "By 2024, no represented room-temperature-superconductivity candidate had produced independent reproducible evidence sufficient to establish the claim. LK-99 had failed intensive candidate-specific replication, while the earlier high-profile Dias-associated claims had been retracted. This supports the record's negative conclusion without converting those episodes into a field-wide measured null result across every material class or condition. The absence of a confirmed reproducible candidate is meaningful, but it remains distinct from proof that no future candidate can succeed.",
      vectors: ["contesting--represented-candidates-not-independently-reproduced"],
      date: "2024",
      sourceReference: "Synthesis of IN-001 retraction notices and IN-002 independent LK-99 experiments; no additional standalone replication event",
      sources: [
        { citation: "Nature, ‘Retraction Note: Room-temperature superconductivity in a carbonaceous sulfur hydride’ (2022)", url: "https://www.nature.com/articles/s41586-022-05294-9", doi: "10.1038/s41586-022-05294-9", locator: "Underlying retraction notice already represented in IN-001; synthesis source, not a new independent result" },
        { citation: "Nature, ‘Retraction Note: Evidence of near-ambient superconductivity in a N-doped lutetium hydride’ (2023)", url: "https://www.nature.com/articles/s41586-023-06774-2", doi: "10.1038/s41586-023-06774-2", locator: "Underlying retraction notice already represented in IN-001; synthesis source" },
        { citation: "Guo, Li and Jia, ‘Ferromagnetic half levitation of LK-99-like synthetic samples’ (2023)", url: "https://link.springer.com/article/10.1007/s11433-023-2201-9", doi: "10.1007/s11433-023-2201-9", locator: "Sample-specific negative LK-99 evidence already represented in IN-002; not an additional replication" },
        { citation: "Kumar et al., ‘Absence of Superconductivity in LK-99 at Ambient Conditions’ (2023)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10633996/", doi: "10.1021/acsomega.3c06096", locator: "Experimental LK-99 negative result already represented in IN-002; not a separate instance" },
      ],
    },
    {
      id: "IN-006",
      qualifiedEvent: "2025–26 activity — nickelate stabilisation and a new high-pressure record claim",
      description: "Field activity continued after 2024. A Stanford/SLAC nickelate result was published in Nature in December 2024 and publicised by SLAC in February 2025; its transition temperature is far below room temperature, so it is broader materials-science context rather than evidence for this claim. A LaSc₂H₂₄ preprint submitted on 29 September 2025 reports resistance, magnetic-field-suppression and thirteen repeat-run measurements at 195–266 GPa, with onset temperatures up to 298 K. This is a substantive single-team high-pressure candidate, not a confirmed result: it remains an unreplicated preprint and does not establish reproducible room-temperature superconductivity. The claimed March 2026 PNAS field-wide roadmap was not verified and is removed. The instance records the candidate accurately without treating it as either confirmation or a duplicate new record.",
      vectors: ["partial--unreplicated-high-pressure-room-temperature-candidate"],
      date: "2025–26",
      sourceReference: "Ko et al., Nature (published online 19 Dec 2024), and SLAC announcement (4 Feb 2025); Song et al., arXiv:2510.01273v2 (submitted 29 Sep, revised 6 Oct 2025)",
      sources: [
        { citation: "Ko et al., ‘Signatures of ambient pressure superconductivity in thin film La₃Ni₂O₇’, Nature 638, 935–940 (2025; first online 19 Dec 2024)", url: "https://www.nature.com/articles/s41586-024-08525-3", doi: "10.1038/s41586-024-08525-3", locator: "Primary ambient-pressure thin-film nickelate study; transition onset about 26–42 K, not room temperature; author correction noted 31 Mar 2026" },
        { citation: "SLAC National Accelerator Laboratory, ‘In a first, researchers stabilize a promising new class of high-temperature superconductors at room pressure’ (4 Feb 2025)", url: "https://www6.slac.stanford.edu/news/2025-02-04-first-researchers-stabilize-promising-new-class-high-temperature-superconductors", locator: "Institutional account of the same Ko et al. nickelate study; not a separate research result" },
        { citation: "Song et al., ‘Room-Temperature Superconductivity at 298 K in Ternary La-Sc-H System at High-pressure Conditions’, arXiv:2510.01273v2 (revised 6 Oct 2025; submitted 29 Sep 2025)", url: "https://arxiv.org/abs/2510.01273v2", doi: "10.48550/arXiv.2510.01273", locator: "Primary single-team preprint: 195–266 GPa, onset up to 298 K and thirteen within-team runs; unreplicated claim, not independent confirmation" },
      ],
    },
    {
      id: "IN-007",
      qualifiedEvent: "Semenok et al. — independent LaSc₂H₂₄ synthesis attempts with no observed near-room-temperature superconductivity",
      description: "A March 2026 German Physical Society conference abstract by Semenok, Troyan, Zhou and Struzhkin reported unsuccessful attempts to reproduce the 2025 Song et al. LaSc₂H₂₄ claim using a La–Sc alloy precursor at 264–280 GPa, with no superconductivity detected between 255 K and 295 K in the resulting hydride. A subsequent research preprint by Semenok and colleagues (arXiv:2605.29985, submitted 28 May 2026; version 2 revised 20 August 2026) reports seven synthesis attempts at approximately 250–280 GPa and no superconducting traces in the resulting La–Sc–H hydrides across 245–300 K. Version 2 adds three experiments and detailed precursor characterisation. This is independent experimental non-observation relevant to the earlier IN-006 candidate, not seven independently replicated studies or a second independent result from the March abstract. The authors identify a critical synthesis-equivalence limitation: their alloy precursor differs from simultaneous deposition of La and Sc metals, which may be important to producing the claimed phase. Failure to obtain superconductivity in these samples therefore does not prove that identically prepared LaSc₂H₂₄ is non-superconducting, definitively falsify Song et al., or disprove room-temperature superconductivity across other materials. The follow-up remains a preprint rather than a verified peer-reviewed journal publication.",
      vectors: ["contesting--independent-experimental-non-observation-synthesis-equivalence-unresolved"],
      date: "2026-03–08",
      sourceReference: "Semenok et al., DPG Dresden 2026 conference abstract and arXiv:2605.29985v2 (20 August 2026)",
      sources: [
        { citation: "Semenok, Troyan, Zhou and Struzhkin, 'Search for Room-temperature Superconductivity in the La-Sc-H System', DPG Dresden TT 80.8 (12 March 2026)", url: "https://www.dpg-verhandlungen.de/year/2026/conference/dresden/part/tt/session/80/contribution/8", locator: "Conference abstract: alloy-precursor attempts at 264–280 GPa; no superconductivity detected at 255–295 K; preliminary report, not a separate confirmed publication" },
        { citation: "Semenok et al., 'Stability Analysis of Superconductivity in P6/mmm-LaSc₂H₂₄ and its Experimental Reproducibility from La-Sc Alloys', arXiv:2605.29985v2 (20 August 2026)", url: "https://arxiv.org/abs/2605.29985v2", doi: "10.48550/arXiv.2605.29985", locator: "Seven alloy-precursor synthesis attempts at 250–280 GPa; no superconductivity at 245–300 K; different precursor method may account for non-reproduction; preprint, not verified peer reviewed" },
      ],
    },
    {
      "id": "IN-008",
      "sourceReference": "Du, Guo et al. (2026), Nature, DOI 10.1038/s41586-026-11367-w",
      "qualifiedEvent": "Du and Guo — microfabricated La–Sc hydrides with near-freezing transition onsets",
      "description": "Du, Guo and colleagues report peer-reviewed high-pressure La–Sc–H transport experiments with controlled focused-ion-beam precursor preparation at approximately 240–260 GPa. Onsets span 258–267 K; measured resistance below instrumental resolution occurs up to 243 K (not 267 K). Magnetic-field suppression, magnetoresistance hysteresis consistent with vortex pinning and XRD indicating a dominant hexagonal LaSc₂H₂₄-type phase with minority phases provide convergent but bounded evidence. One sample was remeasured across more than 280 days and in two laboratory measurement setups; this is not separate independent synthesis of that sample. This distinct research team's results corroborate high-temperature behaviour in the material system recorded in IN-006 and address synthesis variability in RM-001, but neither reproduce the 298 K claim nor establish independently reproducible room-temperature superconductivity. Phase attribution, synthesis equivalence and the microscopic origin of oscillations remain constrained. The paper reports no competing interests; authors report their own experiments.",
      "vectors": [
        "PARTIAL"
      ],
      "date": "2026-12-16",
      "sources": [
        {
          "citation": "Du, F., Guo, C. M. et al. (2026), Evidence for superconductivity onset close to 270 K in pressurized ternary La–Sc–H, Nature.",
          "url": "https://www.nature.com/articles/s41586-026-11367-w.pdf#page=1",
          "locator": "Abstract; Figs. 1–4, Table 1, Methods and extended data; published 16 December 2026.",
          "doi": "10.1038/s41586-026-11367-w"
        }
      ]
    },
    {
      "id": "IN-009",
      "sourceReference": "Jilin University institutional release (17 December 2026); original Wu et al. paper not retrieved",
      "qualifiedEvent": "Wu et al. — institutional report of high-pressure La–Sc–H and isotope response",
      "description": "Jilin University's 17 December technical release reports a distinct team's La–Sc–H experiments at 200–270 GPa, transitions near 270 K, repeat zero-resistance observations in multiple samples, magnetic-field suppression and a roughly 72 K hydrogen-to-deuterium transition shift. The release attributes the result to Wu et al., Nature 16 December 2026, DOI 10.1038/s41586-026-11437-z. The journal full text and PDF could not be retrieved; the figures and statements in the author institution's release are the only primary evidential object admitted here. Exact zero-resistance temperatures, sample comparison, methodology and first public research version remain unverified. This is a bounded Emerging Signal, not a verified independent replication of Song's 298 K claim, Du's sample, or a room-temperature result. No separate assessment basis is assigned to this institutional account.",
      "vectors": [
        "PARTIAL"
      ],
      "date": "2026-12-17",
      "sources": [
        {
          "citation": "Jilin University School of Physics (2026), 吉林大学黄晓丽教授团队在氢化物超导研究领域取得新突破 (Huang Xiaoli team's hydride superconductivity advance).",
          "url": "https://news.jlu.edu.cn/info/1306/62449.htm",
          "locator": "17 December technical release, Figs. 1–3; author institution reporting its own research. Underlying Nature DOI 10.1038/s41586-026-11437-z is a publication locator, not the reviewed full text."
        }
      ]
    },
  ],

  assessments: [
    // APPEND-ONLY. Do not modify existing entries.
    {
      id: "AS-001",
      date: "2024-01-15",
      pressureState: "collapsed",
      verificationStage: "VS-05",
      summary: "The claim has not been satisfied. No room-temperature superconductor has been reproduced under independent laboratory conditions to the community's current evidence standards. The two most prominent recent claims (Dias, LK-99) both failed replication — one through misconduct findings, one through rapid systematic null results from over forty independent groups. The confirmed high-pressure hydride results (INST-003) demonstrate that reproducible superconductivity approaching room temperature is achievable under extreme pressure, but not at room temperature or ambient pressure, and no material has met the community's evidence standard — zero resistance, Meissner effect, and specific heat anomaly, all independently confirmed — at conditions resembling laboratory practicality. The pressure state is COLLAPSED: the claim has been tested repeatedly, most recently and most rapidly in the LK-99 episode (INST-002), and no candidate has survived independent replication. The record remains open to reopening under AT-001 should a future material meet the tightened standard.",
      assessorNote: null,
    },
    {
      id: "AS-002",
      date: "2026-06-29",
      pressureState: "collapsed",
      verificationStage: "VS-05",
      summary: "The claim remains unsatisfied and the pressure state remains COLLAPSED. IN-006 documents that the field did not go quiet after the 2024 null result — a nickelate stabilisation at ambient pressure (Feb 2025), a new 298K high-pressure record (Nov 2025, unreplicated), and a March 2026 field-wide research roadmap all represent real activity — but none meets AT-001's reopening condition: zero resistance, Meissner effect, and specific-heat anomaly, confirmed independently, under the community's tightened standard. The November 2025 result is the closest superficial match to a 'room-temperature' headline since LK-99, and is explicitly logged here so that the record does not appear to have missed it; on examination it fails the same threshold IN-001 through IN-003 already established — high pressure, no independent confirmation, no full evidentiary set. This assessment exists to confirm the COLLAPSED state remains correct under current evidence, not to revise it. The record's status remains CLOSED.",
      assessorNote: "Sourced from: SLAC/Stanford nickelate result via Physics World and ScienceDaily coverage (Feb 2025, reported through 2025–26); La-Sc-H 298K claim via Physics World coverage of an arXiv preprint (Nov 2025) — not independently replicated, and the arXiv preprint itself not directly read; PNAS roadmap referenced via secondary summary (March 2026), primary paper not directly read. Given this record's COLLAPSED/CLOSED status and the high public-interest sensitivity of room-temperature superconductivity claims, primary-source verification of the 298K claim in particular is recommended before this assessment is cited as authoritative.",
    },
    {
      id: "AS-003",
      date: "2026-09-20",
      pressureState: "collapsed",
      verificationStage: "VS-05",
      summary: "LPR-001-D22 narrows the record's evidential basis but preserves the COLLAPSED / VS-05 judgement. The Dias-associated retractions are serious reliability and provenance failures, not established findings that both datasets were falsified; LK-99 remains decisive candidate-specific negative replication evidence, not a field-wide null experiment. High-pressure hydrides demonstrate very high transition temperatures below room temperature, while LaSc₂H₂₄ is now represented accurately as a single-team 298 K high-pressure preprint with reported supporting measurements but no independent replication. No candidate has yet supplied independently reproducible evidence that establishes room-temperature superconductivity under laboratory conditions. The collapse judgement is therefore about the represented claims failing to survive the required reproducibility test, not a claim that a universal three-signature rule has been formally adopted or that the underlying physical possibility has been disproved.",
      assessorNote: "Corrective assessment following LPR-001-D22 bounded provenance repair. AS-001 and AS-002 are preserved append-only. The state and stage were explicitly re-evaluated because earlier wording relied partly on an unsupported universal standard; they are retained on the narrower independent-reproducibility basis. No new evidence is admitted: the 2025 LaSc₂H₂₄ work was already IN-006.",
    },
    {
      id: "AS-004",
      date: "2026-10-30",
      pressureState: "collapsed",
      verificationStage: "VS-05",
      summary: "Normal Record Review admits IN-007, an independent experimental challenge to the 2025 single-team LaSc₂H₂₄ near-room-temperature superconductivity claim already represented in IN-006. Semenok and colleagues report seven unsuccessful La–Sc alloy-precursor synthesis attempts at 250–280 GPa and no superconductivity in resulting hydrides between 245 K and 300 K (arXiv:2605.29985v2). The March 2026 DPG abstract and later preprint are related reports from overlapping researchers, not two independent replications. Crucially, the alloy precursor differs from the simultaneous La/Sc deposition method potentially required for the originally claimed phase; synthesis equivalence is not established. The negative result reinforces the absence of independently reproduced room-temperature superconductivity among represented candidates, but does not conclusively falsify an identically synthesised LaSc₂H₂₄ sample, establish a universal null, or prove physical impossibility. The preprint has not been verified as peer-reviewed journal work. COLLAPSED / VS-05 is reaffirmed on the record's bounded reproducibility basis.",
      assessorNote: "Operator-approved Normal Record Review, 30 October 2026. Source-level review of DPG Dresden TT 80.8 and Semenok et al. arXiv:2605.29985v2 (20 August 2026); seven experiments are within one research report. Distinct synthesis precursor and publication-status limitations explicitly retained. No historical assessment rewritten; no claim-wide impossibility inference.",
    },
    {
      id: "AS-005",
      date: "2026-11-15",
      pressureState: "collapsed",
      verificationStage: "VS-04",
      changeKind: "verification_stage_correction",
      summary: "This is a governed current Verification Stage correction using existing evidence, not the observation of a new material or a change in the COLLAPSED Pressure State. The claim concerns a room-temperature superconductor reproducible under laboratory conditions; high pressure is not automatically outside that wording. The independent experimental LK-99 replication campaign (IN-002) and documented candidate-specific adversarial scrutiny reached Replication (VS-04), even though they did not confirm superconductivity. The later LaSc₂H₂₄ candidate (IN-006) remains a single-team high-pressure preprint with repeat measurements, not independently reproduced operation of a room-temperature superconductor. Semenok and colleagues (IN-007) report seven negative alloy-precursor synthesis attempts; the DPG abstract and subsequent preprint are related accounts of overlapping work, not independent successful confirmations, and their precursor differs from the original simultaneous La/Sc preparation. This constrains exact-method falsification and prohibits a universal null inference. Earlier reproduced hydride superconductors remain below room temperature; the testing campaign and material-science field are not themselves the sustained or applied operation of the claimed reproducible room-temperature capability required for VS-05. The July historical reviews interpreted AS-001/AS-002 VS-05 as VS-04, but do not automatically revise subsequent AS-003/AS-004. This assessment explicitly corrects the latter present-day stage warrant, while preserving their original conclusions and every recorded limitation. COLLAPSED is retained for represented failures under the existing claim boundary, not as proof of physical impossibility. No new evidence, source, claim, status or Pressure State change.",
      assessorNote: "Proposed FIP-A03 operator-ratified stage reconciliation, with issuance date to be confirmed at implementation. Authority: July 2026 ratified semantic ruling and legacy assignment review; docs/programmes/FIP-001/reviews/A03-BOUNDED-CURRENT-STAGE-WARRANT-2026-11-15.md. Sources already admitted: IN-001 Dias retractions; IN-002 LK-99 replication campaign; IN-003 lower-than-room-temperature hydrides; IN-006 unreplicated Song et al. LaSc₂H₂₄ preprint; IN-007 Semenok et al. DPG 2026 and arXiv:2605.29985v2 with synthesis-equivalence limit. No independent replication count is inferred from seven experiments within one team or two related reports. Retain AS-001 through AS-004, all mutations and July AS-001/AS-002 interpreted-stage overlays. The September AS-003 and October AS-004 operator-approved reaffirmations are not erased; only their previously controlling current VS-05 stage is prospectively corrected."
    },
    {
      "id": "AS-006",
      "date": "2026-12-19",
      "pressureState": "collapsed",
      "verificationStage": "VS-04",
      "summary": "IN-008 provides substantial peer-reviewed, distinct-team experimental corroboration of superconducting behaviour in the high-pressure La–Sc–H material family: controlled precursor preparation, onsets up to 267 K, zero resistance within measurement resolution up to 243 K, field-dependent transitions and corroborating structural/magnetotransport evidence. The evidential balance has changed from an unreplicated 298 K candidate and a negative synthesis attempt (IN-006/IN-007) to credible corroboration of near-room-temperature high-pressure behaviour. The result is not replication of the 298 K claim, and different precursor routes, mixed phases and exact synthesis equivalence remain open. Repeated measurements of one sample are not independent new synthesis. High pressure is within the claim's laboratory wording, but the demonstrated transition temperatures remain below conventional room temperature. IN-009 records the Wu institutional Emerging Signal separately; its inaccessible original paper is not relied on for this assessment. COLLAPSED / VS-04 is reaffirmed for represented room-temperature claims and the unsatisfied AT-001, not physical impossibility. The new evidence changes the candidate-specific rationale without establishing independently reproduced room-temperature superconductivity or warranting reopening.",
      "assessorNote": "Operator-approved 19 December Scout flag 03 INSTANCE + NEW ASSESSMENT; basis is Du/Guo et al. (IN-008) alone for the new evidential finding. Wu flag 04 is separately INSTANCE ONLY and cannot independently drive reassessment. Same-state reaffirmation; historical assessments, claim and questions retained.",
      "sources": [
        {
          "citation": "Du, F., Guo, C. M. et al. (2026), Evidence for superconductivity onset close to 270 K in pressurized ternary La–Sc–H, Nature.",
          "url": "https://www.nature.com/articles/s41586-026-11367-w.pdf#page=1",
          "locator": "Abstract; Figs. 1–4, Table 1, Methods and extended data; published 16 December 2026.",
          "doi": "10.1038/s41586-026-11367-w"
        }
      ]
    },
  ],

  mechanisms: [
    {
      id: "CM-001",
      type: "COLLAPSE MECHANISM",
      description: "Premature public claim before independent replication. The Dias-associated claims and LK-99 were publicly prominent before independent laboratories had established reproducibility. That sequence amplifies attention and raises the cost of later correction when a claim fails scrutiny. The record does not infer a shared intent, a common misconduct finding, or a demonstrated incentive motive across the cases. It records the narrower recurring risk: extraordinary materials claims can become public narratives before the independent evidence needed to establish them exists.",
    },
    {
      id: "RM-001",
      type: "RESISTANCE MECHANISM",
      description: "Sample sensitivity and synthesis irreproducibility. Superconducting properties in complex materials are highly sensitive to synthesis conditions: stoichiometry, impurity levels, grain boundaries, and thermal history all affect whether a material exhibits superconductivity and at what temperature. This creates a structural resistance to reproducibility independent of any intent to deceive: even a genuine room-temperature superconductor might be difficult to reproduce if its properties depend on poorly characterised synthesis variables. The resistance mechanism explains why the high-pressure hydride results took years to reproduce even when genuine, and why the LK-99 apparent partial corroborations (some groups observed partial levitation) could coexist with the definitive null on superconductivity itself.",
    },
    {
      id: "AT-001",
      type: "ATTRACTOR",
      description: "Independently reproducible room-temperature superconductivity under documented laboratory conditions. A future candidate would provide a bounded evidential basis for considering governed reopening when independent laboratories reproduce a room-temperature transition using disclosed material preparation and measurement protocols, with convergent electrical, magnetic and other context-appropriate evidence sufficient to establish superconductivity. The record does not prescribe a universal fixed trio of signatures; the evidential package must be inspectable, coherent and independently reproducible. The attractor is outcome-based rather than tied to a particular material or headline temperature claim.",
    }
  ],

  lineage: {
    items: [
    { year: "1986–2010s", text: "High-temperature superconductor discovery and mechanism debate. Cuprate superconductors are discovered and reproduced; the mechanism remains unresolved (FR-AM-0003). The community establishes that superconductivity above 77K is achievable and reproducible. Room temperature remains a theoretical goal." },
    { year: "2015–19", text: "High-pressure hydrides — confirmed reproducibility approaching room temperature. Hydrogen sulfide at 203K and lanthanum hydride at 250–260K are reproduced independently. Room-temperature superconductivity under extreme pressure becomes a credible near-term target." },
    { year: "2020–23", text: "Dias-associated claims and retractions. Two high-profile Nature papers report near-room-temperature and room-temperature superconductivity, then are retracted over serious data-reliability and material-provenance concerns. The retraction notices do not establish that both cases were formal misconduct findings." },
    { year: "Jul–Aug 2023", text: "LK-99 — rapid candidate-specific replication failure. International testing does not reproduce a superconducting transition or zero resistance in the claimed ambient-pressure material. The claim collapses through failed independent reproduction." },
    { year: "2024–25", text: "No independently reproduced room-temperature candidate. High-pressure hydrides remain strong below-room-temperature context. A 2025 LaSc₂H₂₄ preprint reports an unreplicated 298 K high-pressure candidate; it is recorded without reopening the claim." }
    ],
    relatedRecords: [],
  },

  openQuestions: [
    {
      id: "OQ-001",
      question: "What minimum form of independent, convergent evidence should the Observatory require before treating a room-temperature-superconductivity result as a reopening candidate, without imposing an unsupported universal checklist of signatures?",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-002",
      question: "CM-001 (pre-announcement collapse mechanism) appears independently in FR-AM-0001 and FR-AM-0005 across different eras and phenomena. Two occurrences of the same collapse mechanism within one programme is a new corpus observation. Does this constitute a programme-level mechanism pattern?",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-003",
      question: "At the 8 October 2026 consistency checkpoint, FR-AM-0004 (commercial fusion), FR-AM-0006 and FR-AM-0007 are ESCALATING in PROG-AM; FR-AM-0004 is not the programme's sole escalating record. What evidence bears on whether commercial fusion is structurally different from the collapsed FR-AM-0001 and FR-AM-0005, and whether it is exposed to the same collapse dynamics? Programme membership or the number of escalating records alone does not establish that it will follow a collapsed record's trajectory.",
      raisedDate: "2024-01-15",
    },
    {
      id: "OQ-004",
      question: "IN-006 now records a single-team 298 K high-pressure LaSc₂H₂₄ preprint without reopening the claim. What threshold—such as an independent replication attempt, a peer-reviewed primary report, or a materially new evidential feature—should trigger a Normal Record Review rather than repeated logging of an unreplicated candidate?",
      raisedDate: "2026-06-29",
    }
  ],

  mutationLog: [
    {
      "id": "M-030",
      "date": "2026-12-19",
      "field": "assessment_issued",
      "from": "AS-005",
      "to": "AS-006",
      "note": "Operator-approved flag 2026-12-19-03; reassessment based on admitted Du IN-008 only, COLLAPSED / VS-04 reaffirmed. Wu IN-009 remains bounded and is not independent assessment basis. Receipt: docs/reviews/SCOUT-2026-12-19-APPROVED-INSTANCES.json."
    },
    {
      "id": "M-029",
      "date": "2026-12-19",
      "field": "instance_appended",
      "from": "IN-008",
      "to": "IN-009",
      "note": "Approved Scout flag 2026-12-19-04; explicit separate implementation authorisation “AUTHORISED” on 19 December. INSTANCE ONLY; institutional Emerging Signal, primary paper unavailable. Receipt: docs/reviews/SCOUT-2026-12-19-APPROVED-INSTANCES.json."
    },
    {
      "id": "M-028",
      "date": "2026-12-19",
      "field": "instance_appended",
      "from": "IN-007",
      "to": "IN-008",
      "note": "Approved Scout flag 2026-12-19-03; explicit separate implementation authorisation “AUTHORISED” on 19 December. INSTANCE + NEW ASSESSMENT; admitted before reassessment. Receipt: docs/reviews/SCOUT-2026-12-19-APPROVED-INSTANCES.json."
    },
    { id: "M-027", date: "2026-12-06", field: "provenance_review_completed", from: "LPR-001-D99 discrepancies_found / pending", to: "LPR-001-D99 discrepancies_corrected / completed", note: "Governed D99 repair closure following separately merged source repairs (M-024, PR #317), vector alignment (M-025, PR #321), and final author-reference/document-link residual repairs (M-026, PR #323). Seven existing instances rechecked against retained D67/D99 review and residual audit; IN-001, IN-002, IN-004, IN-005, IN-006 substantive discrepancies corrected; IN-003 enrichment and IN-007 verification retained. The original D99 findings and pre-closure residual audit are preserved unchanged. Separate Song-versus-Semenok synthesis equivalence remains a scientific-review question, not an unresolved D99 attribution defect. No new evidence, new provenance review cycle, claim/assessment/pressure-state/verification-stage/status change. Source: docs/provenance/LPR-001-D99-FR-AM-0005-CLOSURE-2026-12-06.md. Original review ID and date retained." },
    { id: "M-026", date: "2026-12-06", field: "editorial_correction", from: "IN-002 sourceReference: Guo, Li and Jia (2023), LK-99-like sample tests; Karn et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis", to: "IN-002 sourceReference: Guo, Li and Jia (2023), LK-99-like sample tests; Kumar et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis", note: "LPR-001-D99 residual R1: corrected the stale IN-002 sourceReference first-author name to match the already corrected ACS Omega primary citation for DOI 10.1021/acsomega.3c06096 (Kapil Kumar first author). R2 resolved separately by preserving the exact PR #320 IN-001 scope document at the M-025 cited canonical path. This is attribution/documentation-only cleanup; no new evidence, instances, descriptions, vectors, assessments, stage, pressure state, status or D99 provenance disposition change. D99 remains discrepancies_found/pending pending final independent residual acceptance and authorised closure." },
    { id: "M-025", date: "2026-12-06", field: "vector_corrected", from: "IN-001: contesting--data-manipulation-both-papers-retracted", to: "IN-001: contesting--both-claims-retracted-data-integrity-and-provenance-concerns", note: "Bounded editorial alignment of IN-001 vector with the two original Nature retraction notices and existing scientific description. Both papers were retracted; documented data-integrity and material-provenance concerns do not establish deliberate manipulation of both datasets. No evidence instance added, no description/date/source/claim/assessment, pressureState, verificationStage, record status or LPR D99 disposition changed. The original vector is preserved in this from field and frozen historical checkpoints are rewound for test parity. See docs/reviews/FR-AM-0005-IN001-VECTOR-ALIGNMENT-SCOPE-2026-12-06.md (scope PR #320). D99 remains discrepancies_found/pending until residual-discrepancy review and authorised disposition." },
    { id: "M-024", date: "2026-12-06", field: "source_attribution_correction", from: "IN-002/004/005/006 generic or unrelated attribution; IN-006 obsolete roadmap title", to: "Verified primary/editorial source locators and aligned IN-006 title", note: "Bounded D99 attribution repair proposal: Guo/Karn LK-99 experiment identifiers, Nature Physics editorial, IN-005 inherited source trail, and Ko/SLAC/Song source locators added. All new attributions are explicitly verified substitutions, not recovered original D22 citations. No new evidence admitted or assessment/pressure state/stage changed. D99 discrepancies_found/pending marker remains until independent acceptance; IN-001 vector discrepancy remains separately pending. See docs/reviews/LPR-001-D99-ATTRIBUTION-REPAIR-PROPOSAL-2026-12-06.md." },
    { id: "M-023", date: "2026-12-06", field: "provenance_review", from: "LPR-001-D67 discrepancies_found / pending", to: "LPR-001-D99 discrepancies_found / pending", note: "Third-cycle bounded provenance review of all seven existing instances. IN-001 retraction notices, IN-003 hydride publications, IN-006 Song arXiv submission history, and IN-007 DPG/Semenok preprint corroborated; LK-99 negative replication supported by primary published studies. Outstanding attribution defects remain: IN-002 sources include an expressly unrelated Guo paper and no identified primary replication citation; IN-004 and IN-005 rely on generic or incompletely identified citations; IN-006 lacks a structured primary preprint locator. These are referred for operator-approved bounded correction, not silently repaired. Existing D67 pending status preserved. No new evidence admitted, no assessment, state or stage change. Queue advancement records completed audit, not discrepancy resolution." },
    {
      id: "M-022",
      date: "2026-11-15",
      field: "assessment_correction",
      from: "AS-004 / COLLAPSED / VS-05",
      to: "AS-005 / COLLAPSED / VS-04",
      note: "Operator-ratified FIP-A03 current-stage semantic correction, if separately authorised for implementation. LK-99's independent, including null, reproduction attempts support VS-04; no qualifying reproducibly functioning room-temperature material supports VS-05. IN-007's alloy precursor differs from Song et al., and the conference abstract/preprint are one linked research packet, not independent studies or exact-method falsification. Both the September AS-003 and October AS-004 VS-05 reaffirmations remain in the historical sequence, with July AS-001/AS-002 review overlays preserved. No claim-wide impossibility finding, new evidence, pressure-state change or alteration of the existing CLOSED status. Scope: docs/programmes/FIP-001/proposals/A03-TWO-RECORD-APPEND-ONLY-STAGE-CORRECTIONS-2026-11-15.md."
    },
    { id: "M-021", date: "2026-10-31", field: "provenance_review", from: "LPR-001-D22 discrepancies_corrected / completed", to: "LPR-001-D67 discrepancies_found / pending", note: "Second-cycle LPR-001 review of all seven admitted instances, deterministically selected after D66 marker repair and verification on canonical main (PR #224). IN-003 enriched with publisher-verified DOI URLs and already-attributed Drozdov 2019 source; IN-007 primary abstract and v2 preprint verified; five bounded attribution/representation discrepancies held for operator approval (IN-001, IN-002, IN-004, IN-005, IN-006). No scientific descriptions, vectors, assessments, state or stage changed. Receipt docs/reviews/LPR-001-D67-FR-AM-0005-2026-10-31.json. Nonmaterial syntax repair recorded separately in M-020." },
    { id: "M-020", date: "2026-10-31", field: "editorial_syntax_repair", from: "Missing array commas before approved IN-007 and AS-004", to: "Valid JavaScript evidence and assessment arrays", note: "Mechanical parser repair of omissions introduced during PR #223; no evidence text, identity, date, vector, assessment or scientific meaning changed. Included with governed D67 provenance review to restore importability and validation." },
    { id: "M-019", date: "2026-10-30", field: "normal_record_review", from: "6 evidence instances / AS-003", to: "7 evidence instances / AS-004", note: "Operator-approved Semenok et al. independent experimental non-observation admitted as IN-007, with DPG abstract and arXiv:2605.29985v2 treated as related reports, not independent confirmations. Alloy-precursor synthesis differs from original proposed preparation, so exact reproduction and definitive falsification are not established. AS-004 reaffirms COLLAPSED / VS-05. Earlier history retained." },
    {"id":"M-018","date":"2026-10-24","field":"editorial_correction","from":"ATTRACTOR wording assigned a governed institutional consequence directly to the future evidence event","to":"ATTRACTOR wording preserves the evidence route while reserving State, Stage, verdict or reopening consequences to governed assessment","note":"Operator-authorised A4 institutional-authority consistency repair. Correct AT-001 explanatory wording only; no new evidence, scientific threshold, evidence target, Pressure State, Verification Stage, assessment or ATTRACTOR identity changed. This repair is independent of the closed ATTRACTOR taxonomy v2 FAIL. Receipt: docs/reviews/A4-INSTITUTIONAL-AUTHORITY-CONSISTENCY-REPAIR-2026-10-24.json."},
    {"id":"M-017","date":"2026-10-19","field":"reference_corrected","from":"Named citations without structured verified links","to":"Verified source links on IN-001","note":"Operator-authorised corpus audit Batch 5 / R05, increment 1. Structured provenance enrichment of already admitted citations; no new evidence or reassessment. Scientific descriptions, vectors, sourceReference, assessments, dates, relationships, review status and all prior mutations preserved. Exact field changes, verification limits and deferred work: docs/reviews/VERIFIED-SOURCE-REPAIRS-INCREMENT-1-2026-10-19.json and companion .md."},
    {
      "id": "M-016",
      "date": "2026-10-08",
      "field": "reference_corrected",
      "from": "Stale explanatory cross-reference, regimen or count premise",
      "to": "Explanatory fields aligned with existing record-specific evidence and corpus boundaries",
      "note": "Editorial Correction (GP-001), second consistency batch: openQuestions.2.question aligned with existing admitted evidence, corrected cross-references and the dated corpus checkpoint. No new evidence, reassessment, taxonomy or logging procedure. Claims, instances, assessments, status, provenance metadata, original question IDs and raised dates, and prior mutations unchanged. Previous values and source basis: docs/reviews/MCP-SECONDARY-CONSISTENCY-REPAIR-2026-10-08.json."
    },
    { id: "M-015", date: "2026-09-20", field: "provenance_repair", from: "LPR-001-D22 discrepancies_found / pending", to: "LPR-001-D22 discrepancies_corrected / completed", note: "Bounded correction executed for IN-001 through IN-006. Retracted-paper descriptions were narrowed to the retraction findings; LK-99 was corrected to candidate-specific failed replication; hydride context was source-bounded; the unsupported universal three-signature rule and alleged editorial guidance were removed; post-LK-99 absence claims were narrowed; and IN-006 was corrected for publication/preprint dates, the LaSc₂H₂₄ paper's reported measurements and its unreplicated status, with the unverified PNAS roadmap removed. Structured sources[] added to repaired instances. AS-001 and AS-002 preserved append-only; AS-003 explicitly re-evaluates and retains COLLAPSED / VS-05 on the narrower independent-reproducibility basis. CM-001, AT-001, 2020–23/2024–25 lineage, OQ-001 and OQ-004 brought into consistency. No new evidence admitted." },
    { id: "M-014", date: "2026-09-20", field: "provenance_review", from: "—", to: "LPR-001-D22 discrepancies_found / pending", note: "Bounded provenance audit completed for IN-001 through IN-006. Material representation and attribution discrepancies identified; no material corrections applied. Routine structured-source enrichment withheld where the instance itself requires correction. Queue marker recorded so deterministic LPR selection advances. Bounded correction candidate pending operator approval." },
    {"id":"M-013","date":"2026-09-06","field":"description_restored","from":"Legacy ingestion cutoffs: mechanisms:CM-001, mechanisms:RM-001, mechanisms:AT-001, lineage:1986–2010s","to":"Source-restored complete descriptions","note":"Editorial Correction (GP-001), RENDER-PILOT-001 content restoration: restored CM-001, RM-001, AT-001; lineage 1986–2010s from FR_MF_0005_room_temp_superconductor_reproducibility.html (Drive file 1tRbrLxtIn7a7DH9AmsIqyFPy-V148Ac7). Each damaged value was a verified prefix of the recovered source after the existing FR-MF to FR-AM identifier migration. Restored the omitted remainder using the original converter text normalization; no inferred completion. Existing later corrections retained. Restoration recovers historical wording and does not reaffirm it as the current assessment. Assessments, evidence instances, open questions, claim, status and rendering eligibility unchanged. Source hashes and field receipt: docs/reviews/render-pilot-content-restoration.json; current-assessment compatibility review: docs/reviews/RENDER-PILOT-001-CONTENT-RESTORATION.md."},
    // APPEND-ONLY. Newest first.
    { id: "M-012", date: "2026-07-09", field: "description_reordered", from: "—", to: "DESCRIPTION-REORDERED", note: "Editorial Correction (GP-001): IN-006 description reordered per EP-001 — existing closing synthesis sentence moved to opening, no wording added or removed." },
    { id: "M-011", date: "2026-07-08", field: "reference_corrected", from: "—", to: "REFERENCE-CORRECTED", note: "Editorial Correction (GP-001): the lineage entry and OQ-001, OQ-002, and OQ-003 referred to the stale identifiers FR-MF-0001, FR-MF-0003, and FR-MF-0004 (four occurrences total). Corrected to FR-AM-0001, FR-AM-0003, and FR-AM-0004 following the FR-MF-* → FR-AM-* programme identifier migration. No evidence, interpretation, pressureState, verificationStage, assessment, or open question substance changed." },
    { id: "M-010", date: "2026-06-29", field: "open_question_raised", from: "—", to: "OQ-RAISED", note: "OQ-004 added: whether logging non-threshold-crossing activity on a CLOSED record is a precedent or an over-logging risk." },
    { id: "M-009", date: "2026-06-29", field: "assessment_issued", from: "AS-001", to: "AS-002", note: "AS-002 issued following targeted reassessment of single-assessment records. Pressure state confirmed unchanged: COLLAPSED. Status confirmed unchanged: CLOSED. New evidence (IN-006) does not meet AT-001's reopening condition." },
    { id: "M-008", date: "2026-06-29", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "IN-006 added: nickelate ambient-pressure stabilisation (Feb 2025), 298K high-pressure claim (Nov 2025, unreplicated), PNAS field roadmap (Mar 2026)." },
    { id: "M-007", date: "2026-06-18", field: "record_id_migrated", from: "FR-MF-0005", to: "FR-AM-0005", note: "Programme identity changed. Record identifier migrated to preserve constitutional consistency. FR-MF-* → FR-AM-*. 2026-06-18." },
    { id: "M-006", date: "2024-01-15", field: "programme_panel_added", from: "—", to: "PROGRAMME-PANEL-ADDED", note: "" },
    { id: "M-005", date: "2024-01-15", field: "null_condition_failed", from: "—", to: "NULL-CONDITION-FAILED", note: "" },
    { id: "M-004", date: "2024-01-15", field: "mechanisms_recorded", from: "—", to: "MECHANISMS-RECORDED", note: "" },
    { id: "M-003", date: "2024-01-15", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "" },
    { id: "M-002", date: "2024-01-15", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "" },
    { id: "M-001", date: "2024-01-15", field: "record_created", from: "—", to: "RECORD-CREATED", note: "" }
  ],

  status: "closed",
};
