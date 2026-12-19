/**
 * FR-AI-0009 — World Models — Physical Prediction and Transfer
 * Programme: PROG-AI
 * Admitted 2026-08-19 following bounded AI Programme Coverage Review and
 * canonical Admission and Commitment Record.
 *
 * Constitutional rules:
 * - assessments[] is append-only; currentAssessment is DERIVED, never stored here
 * - mutationLog[] is append-only, newest first
 * - Transition Feed is DERIVED from assessments where pressureState changed
 */

export const FR_AI_0009 = {
  id: "FR-AI-0009",
  programme: "PROG-AI",
  lastProvenanceReview: "2026-12-19",
  provenanceReviewId: "LPR-001-D108",
  provenanceOutcome: "verified",
  provenanceRepairStatus: "not_required",

  claim: {
    statement: "AI systems can learn predictive representations of the physical world that support reliable action when the objects, environment, task, or embodiment differ materially from those encountered during training.",
    shortLabel: "World Models — Physical Prediction and Transfer",
    openedDate: "2026-08-19",
  },

  instances: [
    {
      id: "IN-001",
      qualifiedEvent: "DreamerV3 — general world-model control across more than 150 tasks",
      description: "World-model-based control generalises across an unusually broad benchmark suite under one algorithmic configuration, establishing that learned latent dynamics can support action across heterogeneous task domains. Hafner et al. report DreamerV3 mastering more than 150 diverse control tasks with a single configuration and outperforming specialised methods across the evaluated benchmarks. This is substantive evidence that world-model planning can support broad control capability, but the evidence is primarily benchmark and simulated-environment generality rather than the record's harder requirement of reliable physical transfer across materially changed real-world objects, environments or embodiments.",
      vectors: ["partial--broad-control-generality-without-real-world-transfer"],
      date: "2023–25",
      sourceReference: "Hafner et al., 'Mastering diverse control tasks through world models', Nature 640 (2025), doi:10.1038/s41586-025-08744-2",
      sources: [
        { citation: "Hafner, D. et al. (2025), Mastering diverse control tasks through world models, Nature 640, 647–653.", url: "https://www.nature.com/articles/s41586-025-08744-2", doi: "10.1038/s41586-025-08744-2", locator: "Abstract; evaluation across eight domains and more than 150 tasks; fixed-hyperparameter comparison" },
      ],
    },
    {
      id: "IN-002",
      qualifiedEvent: "V-JEPA 2-AC — zero-shot robot planning in two new laboratory environments",
      description: "This is the strongest current supportive evidence for bounded physical transfer. Assran et al. pre-train V-JEPA 2 on more than one million hours of video and then post-train an action-conditioned world model using less than 62 hours of unlabeled DROID robot video. V-JEPA 2-AC is deployed zero-shot on Franka arms in two different laboratories for image-goal reaching, grasping and pick-and-place without collecting robot data in the target environments and without task-specific training or reward. The result demonstrates useful action-conditioned prediction surviving a meaningful environment shift. It does not yet establish broad task transfer or cross-embodiment transfer because the deployment remains within a constrained manipulation setting and the same general robot platform family.",
      vectors: ["supportive--bounded-zero-shot-physical-transfer"],
      date: "2025",
      sourceReference: "Assran et al., 'V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning', arXiv:2506.09985",
      sources: [
        { citation: "Assran, M. et al. (2025), V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning, arXiv:2506.09985.", url: "https://arxiv.org/abs/2506.09985", locator: "Abstract; >1 million hours pretraining; <62 hours DROID post-training; zero-shot Franka deployment in two labs" },
      ],
    },
    {
      id: "IN-003",
      qualifiedEvent: "Genie 3 — real-time interactive generated worlds with bounded consistency",
      description: "Interactive world simulation advances materially, but the result is not equivalent to reliable physical transfer. Google DeepMind reports that Genie 3 generates 720p interactive environments at roughly 24 frames per second, responds to user actions and maintains environmental consistency for several minutes. DeepMind also states important limits: agent action space is constrained, multi-agent interaction remains difficult, real-world locations are not represented with perfect accuracy, and continuous interaction lasts minutes rather than hours. The evidence therefore supports increasingly capable action-responsive simulation while leaving the record's physical-fidelity and real-world functional-utility commitments unresolved.",
      vectors: ["partial--interactive-simulation-with-transfer-unproven"],
      date: "2025",
      sourceReference: "Google DeepMind, 'Genie 3: A new frontier for world models' (2025), corporate research announcement; no DOI",
      sources: [
        { citation: "Google DeepMind (2025), Genie 3: A new frontier for world models.", url: "https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/", locator: "Capabilities; environmental consistency; limitations; 720p, 24 fps, several-minute interaction" },
      ],
    },
    {
      id: "IN-004",
      qualifiedEvent: "MiraBench — visual fidelity fails as a proxy for action-conditioned reliability",
      description: "Direct benchmark evidence contests the assumption that realistic generated futures are reliable enough for robot planning. Yang et al. introduce MiraBench with more than 16,000 human judgments across 12 representative world-model configurations, evaluating physics adherence, action-following fidelity and optimism bias under failure-inducing actions. The study reports that visual fidelity is a poor proxy for action fidelity, increasing model scale does not reliably improve action following, and optimism bias is pervasive. This directly pressures intervention fidelity and physical fidelity: a model can generate a convincing future while failing to represent what the commanded action would actually cause.",
      vectors: ["contesting--visual-fidelity-does-not-imply-action-reliability"],
      date: "2026",
      sourceReference: "Yang et al., 'MiraBench: Evaluating Action-Conditioned Reliability in Robotic World Models', arXiv:2605.29360",
      sources: [
        { citation: "Yang, T. et al. (2026), MiraBench: Evaluating Action-Conditioned Reliability in Robotic World Models, arXiv:2605.29360.", url: "https://arxiv.org/abs/2605.29360", locator: "Abstract; >16,000 judgments; 12 model configurations; three central findings" },
      ],
    },
    {
      id: "IN-005",
      qualifiedEvent: "What-If World — causal intervention benchmark exposes systematic failures",
      description: "State-of-the-art video world models remain brittle when a physically meaningful variable is changed while the rest of a scene is held stable. Cai et al. construct 319 paired interventions from nuScenes and DROID and evaluate whether generated futures diverge in the way the changed physical condition requires. Across nine models, no system exceeds 52% on the paired score and every tested model fails a substantial fraction of causal interventions. The result is important because each individual video may look plausible while the pair reveals that the model did not track the causal consequence of the intervention. This directly contests the claim's intervention-fidelity commitment.",
      vectors: ["contesting--causal-intervention-fidelity-remains-weak"],
      date: "2026",
      sourceReference: "Cai et al., 'What-If World', arXiv:2605.27589",
      sources: [
        { citation: "Cai, K. et al. (2026), What-If World: A Causal Benchmark for General World Models in Embodied Scenarios, arXiv:2605.27589.", url: "https://arxiv.org/abs/2605.27589", locator: "Abstract; 319 intervention pairs; nuScenes and DROID; nine-model paired-score results" },
      ],
    },
    {
      id: "IN-006",
      qualifiedEvent: "RoboWM-Bench — generated manipulation behaviours remain difficult to execute in physically grounded simulation",
      description: "Embodiment-grounded evaluation shows that visually plausible predicted behaviour can still fail when converted into action and tested for executability in physically grounded simulation / real-to-sim environments. Jiang et al. convert generated human-hand and robotic manipulation videos into embodied action sequences and evaluate those behaviours in simulation-based execution environments rather than establishing physical-robot validation. Across evaluated world models, reliably generating executable behaviour remains an open challenge; reported failure modes include spatial-reasoning errors, unstable contact prediction and non-physical deformation. Fine-tuning on manipulation data improves results but does not remove the physical inconsistencies. This contests physical fidelity and functional utility while remaining bounded to simulation-based embodied executability.",
      vectors: ["contesting--physically-executable-behaviour-remains-unreliable"],
      date: "2026",
      sourceReference: "Jiang et al., 'RoboWM-Bench: A Benchmark for Evaluating World Models in Robotic Manipulation', arXiv:2604.19092",
      sources: [
        { citation: "Jiang, F. et al. (2026), RoboWM-Bench: A Benchmark for Evaluating World Models in Robotic Manipulation, arXiv:2604.19092.", url: "https://arxiv.org/abs/2604.19092", locator: "Abstract; embodied-action conversion and execution; failure modes; fine-tuning result" },
      ],
    },
    {
      id: "IN-007",
      qualifiedEvent: "Mechanistic evidence — physical variables emerge in distributed video-model representations",
      description: "Mechanistic analysis supplies supportive context for the possibility that useful physical prediction need not resemble an explicit physics engine. Joseph et al. probe large-scale video encoders and report that speed and acceleration information is accessible in early layers, while motion-direction information becomes accessible at an intermediate-depth Physics Emergence Zone, with physical variables represented in distributed high-dimensional structures rather than compact factorised state variables. The result bears on mechanism, not transfer: it supports the plausibility that learned representations contain action-relevant physical structure while not establishing that the structure remains sufficiently faithful for reliable planning under changed environments or embodiments.",
      vectors: ["partial--physical-structure-represented-transfer-unresolved"],
      date: "2026",
      sourceReference: "Joseph et al., 'Interpreting Physics in Video World Models', ICML 2026; arXiv:2602.07050",
      sources: [
        { citation: "Joseph, S. et al. (2026), Interpreting Physics in Video World Models, arXiv:2602.07050.", url: "https://arxiv.org/abs/2602.07050", locator: "Abstract; Physics Emergence Zone; speed, acceleration and motion-direction probes; distributed representation conclusion" },
      ],
    },
    {
      id: "IN-008",
      qualifiedEvent: "CaliBench — stochastic physical outcomes remain systematically miscalibrated",
      description: "Distributional evaluation adds a distinct reliability failure mode beyond visual plausibility or single-trajectory physical error. CaliBench (arXiv:2608.16829) evaluates six image-to-video models across nine controlled physical scenes with analytically known stochastic outcome distributions, using repeated generations to test whether model output frequencies match those distributions. The study finds widespread significant miscalibration and severe cases of probability-mass concentration or mode collapse, showing that a generated future can look physically plausible while the model represents the range and likelihood of possible physical outcomes incorrectly. This directly contests the record's physical-reliability commitment because planning under uncertainty depends not only on plausible trajectories but on sufficiently faithful outcome probabilities. The evidential boundary is strict: CaliBench tests image-to-video stochastic calibration in controlled scenes, not action-conditioned robot planning, cross-embodiment transfer or successful physical execution, so it adds contesting mass within the existing reliability shape rather than establishing failure of the full transfer claim.",
      vectors: ["contesting--stochastic-physical-calibration-remains-weak"],
      date: "2026",
      sourceReference: "Sadeghi et al., 'CaliBench: Are the Stochastic Dynamics of Video World Models Physically Calibrated?', arXiv:2608.16829, doi:10.48550/arXiv.2608.16829",
      sources: [
        { citation: "Sadeghi, J. et al. (2026), CaliBench: Are the Stochastic Dynamics of Video World Models Physically Calibrated?, arXiv:2608.16829.", url: "https://arxiv.org/abs/2608.16829", locator: "Abstract; nine scenes; six image-to-video models; calibration and probability-mass concentration results" },
      ],
    },
    {
      id: "IN-009",
      qualifiedEvent: "Project Kitchen / Game2Policy — bounded game-to-robot manipulation transfer",
      description: "Li et al. collect human manipulation trajectories in a purpose-built VR cooking game, extract contact-point and sub-goal affordance cues, pre-train an affordance model on those game-collected data, and adapt downstream robot policies with a small number of real-robot demonstrations. The authors report average success-rate gains of 10.0 percentage points in simulation and 18.3 points on real robots in the few-shot setting against policies without that game-data pretraining. This is a controlled, task-specific supportive result for transferring selected manipulation knowledge from a virtual environment to physical action. It is not evidence that an unrestricted video-game corpus yields a generally reliable action-conditioned world model: the game was designed for data collection, the cues were explicitly extracted, and real-robot adaptation remained necessary. The result is a September 2026 preprint; code and platform release is promised upon acceptance, so independent replication and broader task or embodiment transfer remain open.",
      vectors: ["partial--task-specific-game-to-robot-affordance-transfer"],
      date: "2026-09-16",
      sourceReference: "Li et al., 'From Gameplay to Policy: Towards Scalable Robot Data Collection via Gamified Robot-Free Interaction', arXiv:2609.18650",
      sources: [
        { citation: "Li, Z. et al. (2026), From Gameplay to Policy: Towards Scalable Robot Data Collection via Gamified Robot-Free Interaction, arXiv:2609.18650.", url: "https://arxiv.org/abs/2609.18650", locator: "Abstract; Project Kitchen and Game2Policy methods; 10.0-point simulation and 18.3-point real-robot few-shot gains; release statement" },
      ],
    },
  ],

  assessments: [
    // APPEND-ONLY. Do not modify existing entries.
    {
      id: "AS-001",
      date: "2026-08-19",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "The claim enters the corpus under genuine two-sided pressure. V-JEPA 2-AC (IN-002) is substantive supportive evidence: after large-scale observational pretraining and limited robot-video adaptation, a learned action-conditioned model supported zero-shot planning on Franka arms in two target laboratories without target-environment robot data or task-specific reward. DreamerV3 (IN-001) independently shows broad world-model control generality across more than 150 tasks, and Genie 3 (IN-003) shows that interactive action-responsive simulation has advanced beyond passive video generation. Those results do not settle the class-level claim. MiraBench (IN-004), What-If World (IN-005) and RoboWM-Bench (IN-006) directly expose the central boundary: visually plausible futures can be wrong about commanded actions, causal interventions, contact dynamics and executable behaviour. The Pressure State is ESCALATING because credible positive capability and credible failure evidence are both strengthening. Verification Stage is VS-02 because bounded demonstrations and dedicated challenge benchmarks now exist, but reliable transfer across materially different tasks and embodiments has not yet received sufficiently broad independent audit or operational replication.",
      assessorNote: "Admission evidence basis: Hafner et al., Nature 640 (2025), 'Mastering diverse control tasks through world models'; Assran et al., arXiv:2506.09985 (2025), 'V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning'; Google DeepMind, 'Genie 3: A new frontier for world models' (2025); Yang et al., arXiv:2605.29360 (2026), 'MiraBench'; Cai et al., arXiv:2605.27589 (2026), 'What-If World'; Jiang et al., arXiv:2604.19092 (2026), 'RoboWM-Bench'; Joseph et al., ICML / arXiv:2602.07050 (2026), 'Interpreting Physics in Video World Models'. Formal admission and material commitments recorded in Drive on 2026-08-19.",
    },
    {
      id: "AS-002",
      date: "2026-09-28",
      pressureState: "escalating",
      verificationStage: "VS-02",
      summary: "IN-009 adds bounded positive evidence that selected affordance knowledge learned from purpose-built VR gameplay can improve few-shot physical robot manipulation. It sharpens the positive side of the record beyond a merely hypothetical game-to-real route, while the result depends on extracted contact and sub-goal cues and further real-robot demonstrations. It does not demonstrate that large volumes of ordinary commercial gameplay train a generally reliable physical world model. The Worldmodeldata–Mila collaboration has announced a 12-month study of game-data scaling and virtual-to-real transfer, but reports no comparative transfer outcome yet; it remains a prospective test, not an additional validated result. The existing action-fidelity, causal-intervention, physical-calibration and execution counterevidence remains material. Pressure State holds ESCALATING and Verification Stage holds VS-02 pending independent replication and wider task, environment and embodiment tests.",
      assessorNote: "Assessment prompted by the 2026-09-28 review of the WIRED Worldmodeldata report and primary sources. Positive result: Li et al., arXiv:2609.18650 (2026), IN-009. Prospective study only: Mila, 'Worldmodeldata and Mila partner to prove scaling law for world models' (2026-09-11), https://mila.quebec/en/news/worldmodeldata-and-mila-partner-to-prove-scaling-law-for-world-models. A 2020 Doom-to-Turtlebot navigation study (Karttunen et al., arXiv:1905.00741) provides older narrow context but is not separately promoted here. No Worldmodeldata dataset evaluation or independently replicated game-to-physical result was identified in the bounded review.",
    },
  ],

  mechanisms: [
    {
      id: "BN-001",
      type: "BOTTLENECK — MEASUREMENT VALIDITY",
      description: "Visual plausibility as a proxy for action-conditioned and physical fidelity. Conventional video-generation metrics and human realism judgments can rate a future as convincing even when it responds incorrectly to the action or intervention that produced it. MiraBench (IN-004) and What-If World (IN-005) show that this proxy gap is operationally important. The record cannot advance on photorealism alone; evidence must increasingly test whether predicted consequences are causally and physically appropriate for the action taken.",
    },
    {
      id: "RM-001",
      type: "RESISTANCE MECHANISM",
      description: "Distribution and embodiment shift. Predictive representations can encode camera geometry, local object distributions, robot morphology and interaction statistics that are stable inside the training distribution but change under deployment. IN-002 demonstrates some environment transfer, but the strongest positive evidence remains within a constrained manipulation setting and one general robot family. Cross-task and cross-embodiment reliability therefore remain the principal generalisation boundary.",
    },
    {
      id: "RM-002",
      type: "RESISTANCE MECHANISM",
      description: "Compounding prediction error under extended interaction. Autoregressive and recurrent world models repeatedly condition later predictions on earlier predicted states, allowing small spatial, contact or causal errors to accumulate. Genie 3 (IN-003) explicitly identifies interaction duration as bounded, while RoboWM-Bench (IN-006) documents local physical inconsistencies that can become execution failures in physically grounded simulation / real-to-sim environments. Long-horizon reliability is therefore harder than short-horizon visual coherence.",
    },
    {
      id: "AT-001",
      type: "ATTRACTOR",
      description: "Scalable observational pretraining plus sparse action-conditioned adaptation. V-JEPA 2-AC (IN-002) suggests that very large observational video corpora can supply reusable physical priors which comparatively small quantities of robot interaction data can convert into planning capability. If this pattern replicates across substantially different tasks, environments and embodiments, it would provide a scalable route around the cost of collecting task-specific physical interaction data for every deployment setting.",
    },
  ],

  lineage: {
    items: [
      { year: "2018–22", text: "Learned world models become an explicit control paradigm. Latent-dynamics approaches show that agents can learn compact predictive states and plan or learn policies inside them, establishing the architectural idea without settling broad transfer." },
      { year: "2023–25", text: "DreamerV3 demonstrates unusually broad task coverage under one world-model reinforcement-learning configuration. World-model capability expands across control benchmarks, but most evidence remains inside designed environments." },
      { year: "2025", text: "The frontier moves toward observational pretraining and physical planning. V-JEPA 2-AC demonstrates bounded zero-shot planning in new laboratory environments; Genie 3 demonstrates real-time interactive generated worlds. The claim becomes empirically testable beyond passive prediction." },
      { year: "2026", text: "Dedicated causal and embodiment-grounded benchmarks expose a reliability gap. MiraBench and What-If World document action-fidelity and causal-intervention failures; RoboWM-Bench tests generated behaviours for executability in simulation-based environments, including real-to-sim reconstructions. Its benchmark execution failures are not reported physical-robot execution outcomes. The frontier shifts from generating plausible worlds to predicting consequences that remain useful under intervention and transfer." },
    ],
    relatedRecords: [
      { id: "FR-AI-0001", relationship: "Adjacent generalisation claim", note: "LLM Multi-Step Reasoning — tests whether reasoning capability generalises beyond training conditions rather than whether learned physical dynamics transfer under intervention." },
      { id: "FR-AI-0005", relationship: "Architectural context", note: "AGI Through Scaling — may receive evidence from world-model architectures, but does not own the physical-prediction-and-transfer claim." },
      { id: "FR-AI-0008", relationship: "Applied transfer analogue", note: "Medical Imaging Deployment — tracks benchmark-to-deployment generalisation in clinical settings rather than embodied prediction and action." },
    ],
  },

  openQuestions: [
    {
      id: "OQ-001",
      question: "What minimum change in object distribution, environment, task or embodiment should count as material transfer rather than interpolation within the training distribution?",
      raisedDate: "2026-08-19",
    },
    {
      id: "OQ-002",
      question: "Can action-conditioned world models become physically reliable without explicit factorised physics variables, or do distributed learned representations create failure modes that only become visible under intervention?",
      raisedDate: "2026-08-19",
    },
    {
      id: "OQ-003",
      question: "Once dedicated causal and execution benchmarks are used, does improvement in generated-world visual fidelity correlate meaningfully with action-conditioned and physically executable fidelity?",
      raisedDate: "2026-08-19",
    },
    {
      id: "OQ-004",
      question: "Can a world model trained largely from observation transfer useful planning capability across materially different robot embodiments without extensive new interaction data?",
      raisedDate: "2026-08-19",
    },
    {
      id: "OQ-005",
      question: "What evidentiary threshold should be required before success in synthetic or generated environments is treated as evidence of reliable action in the corresponding real physical environment?",
      raisedDate: "2026-08-19",
    },
    {
      id: "OQ-006",
      question: "When evaluated against an otherwise matched real-data baseline, does pretraining on diverse commercial game-action data improve held-out physical task performance, and how does the result change with dataset size, game physics, task and robot embodiment?",
      raisedDate: "2026-09-28",
    },
  ],

  mutationLog: [
    { id: "M-017", date: "2026-12-19", field: "provenance_review", from: "LPR-001-D76", to: "LPR-001-D108", note: "Bounded audit of all nine existing instances completed; nine verified, zero enriched, zero unverifiable, no new material discrepancies. Alternative abstract and manuscript retrieval used for previously inaccessible sources, including Game2Policy; direct arXiv full text remained inaccessible. Normal Record Review candidate only: Gong et al., RoboWorld100, arXiv:2612.11069; not admitted, methodological and duplication checks remain. ESCALATING / VS-02 and all evidence and assessments preserved. Operator accepted audit closure. Outcome verified / not_required." },
    { id: "M-016", date: "2026-11-10", field: "provenance_correction", from: "LPR-001-D76 review_required / pending", to: "LPR-001-D76 discrepancies_corrected / completed", note: "Operator-approved bounded source-fidelity correction to IN-007: early-layer speed and acceleration accessibility distinguished from intermediate-depth motion-direction accessibility. All nine instances reviewed; eight source-faithful and one corrected. No new evidence or reassessment; ESCALATING / VS-02 unchanged." },
    { id: "M-015", date: "2026-11-10", field: "provenance_review", from: "LPR-001-D43", to: "LPR-001-D76", note: "Second-cycle LPR-001 provenance review across all nine existing instances. IN-007 required bounded correction to mechanistic layer-depth description, subsequently approved and applied as M-016. No new scientific evidence admitted. Queue completion marker governed and persisted with refreshed manifest." },
    {
      "id": "M-014",
      "date": "2026-10-08",
      "field": "reference_corrected",
      "from": "Investigated clarification candidate",
      "to": "Bounded wording aligned with source limits and existing assessment",
      "note": "Editorial Correction (GP-001), investigated clarification repair: mechanisms.2.description, lineage.items.3.text corrected after source checks. No new evidence, reassessment, claim-scope change or provenance-cycle completion. Claims, assessment histories/current judgments, status, question IDs and raised dates, review metadata and prior mutation entries preserved. Previous values and source basis: docs/reviews/MCP-CLARIFICATION-REPAIR-2026-10-08.json."
    },
    // APPEND-ONLY. Newest first.
    { id: "M-013", date: "2026-10-06", field: "provenance_correction", from: "LPR-001-D43 review_required / pending", to: "LPR-001-D43 discrepancies_corrected / completed", note: "Operator-approved bounded correction to IN-006. RoboWM-Bench wording narrowed from language implying physical-robot execution to simulation-based embodied executability in physically grounded / real-to-sim environments. IN-006 ID and evidential vector preserved; no assessment, Pressure State, Verification Stage, mechanism, lineage or open question changed." },
    { id: "M-012", date: "2026-10-06", field: "provenance_review", from: "LPR-001-D09", to: "LPR-001-D43", note: "Second-cycle Legacy Provenance Review completed across all nine existing evidence instances. Eight instances verified source-faithful; IN-006 requires operator-approved bounded correction because current wording can imply physical-robot validation whereas RoboWM-Bench v2 validates generated behaviours through physically grounded simulation / real-to-sim execution. No correction applied through LPR-001. No genuinely new scientific evidence admitted or flagged for Normal Record Review. Canonical outcome review_required / pending; Pressure State and Verification Stage unchanged." },
    { id: "M-011", date: "2026-09-28", field: "assessment_issued", from: "AS-001", to: "AS-002", note: "Bounded reassessment after IN-009 and Worldmodeldata–Mila research-plan review. Task-specific game-to-robot support is recognized; commercial game-data transfer remains unvalidated. ESCALATING / VS-02 held. OQ-006 records the controlled comparison needed." },
    { id: "M-010", date: "2026-09-28", field: "instance_added", from: "IN-001–IN-008", to: "IN-001–IN-009", note: "IN-009 Project Kitchen / Game2Policy preprint added as qualified, task-specific game-to-robot transfer evidence. WIRED coverage and the Worldmodeldata–Mila planned study were not treated as demonstrated transfer results." },
    { id: "M-009", date: "2026-09-15", field: "reference_corrected", from: "IN-001 structured source without DOI field", to: "IN-001 structured source with DOI 10.1038/s41586-025-08744-2", note: "Bounded provenance-display correction: the DOI already preserved in IN-001's legacy sourceReference was added to the corresponding structured source so the public Evidence Sources rendering retains it. Citation, URL, locator, evidence wording and assessment are unchanged." },
    { id: "M-008", date: "2026-09-07", field: "provenance_review", from: "—", to: "LPR-001-D09", note: "Legacy provenance review completed. All eight evidence instances examined and verified against their stated primary sources. Structured sources[] provenance added to IN-001 through IN-008 without changing evidence descriptions, vectors, assessment, pressure state, verification stage, mechanisms, lineage or open questions. No material discrepancies and no new scientific-evidence candidates were identified. Review outcome verified; repair not required." },
    { id: "M-007", date: "2026-08-28", field: "reference_corrected", from: "Instance-level references absent", to: "IN-001–IN-008 source references recorded", note: "GP-001 provenance correction following the bounded three-record source/DOI audit. Stable publication identifiers were added to every evidence instance. IN-003 is explicitly identified as a corporate research announcement without a DOI; IN-008 carries its own CaliBench reference because it post-dates AS-001. No evidence description, interpretation, assessment, pressureState, verificationStage, mechanism, or open question changed." },
    { id: "M-006", date: "2026-08-22", field: "instance_added", from: "IN-001–IN-007", to: "IN-001–IN-008", note: "IN-008 CaliBench added following RR-2026-08-22-01 Post-Scout Human Record Review and explicit operator authorization. The approved action was INSTANCE only; AS-001, ESCALATING pressure state and VS-02 verification stage remain unchanged." },
    { id: "M-005", date: "2026-08-19", field: "diagnosis_held", from: "—", to: "DIAGNOSIS-HELD", note: "Admission diagnosis: ESCALATING / VS-02. Positive bounded transfer evidence and direct reliability counterevidence are both substantive." },
    { id: "M-004", date: "2026-08-19", field: "mechanisms_recorded", from: "—", to: "MECHANISMS-RECORDED", note: "BN-001, RM-001, RM-002 and AT-001 recorded from the admission evidence package." },
    { id: "M-003", date: "2026-08-19", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "AS-001 issued. Pressure State: ESCALATING. Verification Stage: VS-02." },
    { id: "M-002", date: "2026-08-19", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "IN-001 through IN-007 admitted as the initial two-sided evidence set." },
    { id: "M-001", date: "2026-08-19", field: "record_created", from: "—", to: "RECORD-CREATED", note: "FR-AI-0009 admitted following bounded AI Programme Coverage Review and formal claim-type/material-commitment admission gate." },
  ],

  status: "open",
};
