/**
 * FR-QE-0007 — Practical Quantum Advantage — Performance Beyond Classical Computation on Relevant Problems
 * Programme: PROG-QE
 * Converted from HTML record by convert-records.js
 *
 * Constitutional rules:
 * - assessments[] is append-only; currentAssessment is DERIVED, never stored here
 * - mutationLog[] is append-only, newest first
 * - Transition Feed is DERIVED from assessments where pressureState changed
 */

export const FR_QE_0007 = {
  id: "FR-QE-0007",
  programme: "PROG-QE",
  lastProvenanceReview: "2026-12-27",
  provenanceReviewId: "LPR-001-D114",
  provenanceOutcome: "pass_after_correction",
  provenanceRepairStatus: "completed",

  claim: {
    statement: "A quantum computer has achieved quantum advantage on a practically relevant problem.",
    shortLabel: "Practical Quantum Advantage — Performance Beyond Classical Computation on Relevant Problems",
    openedDate: "2024-01-15",
  },

  instances: [
    {
      id: "IN-001",
      qualifiedEvent: "Google Sycamore — \"quantum supremacy\" on random circuit sampling",
      description: "Arute et al. (Google, 2019, Nature) report that their 53-qubit Sycamore processor completes a random circuit sampling task in 200 seconds that they estimate would require 10,000 years on Summit, the world's fastest supercomputer at the time. They claim this demonstrates \"quantum supremacy.\" IBM immediately contests the 10,000-year estimate, arguing that their classical simulation methods can complete the task in 2.5 days. Subsequent classical algorithm improvements reduce the estimated classical time further; Pan, Chen, and Zhang (2022) demonstrate classical simulation of Sycamore-class circuits in hours on a GPU cluster. Random circuit sampling has no known practical application — it was designed as a demonstration task. For this record, the settled interpretation in FR-QE-0001 distinguishes the supported experiment and task performance from the unresolved claim that the task was beyond practical classical reach at the original 2019 comparison point. Later classical work superseded the benchmark advantage without automatically proving that the time-indexed 2019 claim was false when made. Practical relevance remains unestablished: random circuit sampling has no identified application where this speedup produces tangible benefit.",
      vectors: ["partial--original-comparison-unresolved-practical-relevance-absent"],
      date: "Oct 2019",
      sourceReference: "Arute et al., Nature 574 (2019), doi:10.1038/s41586-019-1666-5; Pednault et al., arXiv:1910.09534; Pan, Chen & Zhang, Physical Review Letters 129 (2022), doi:10.1103/PhysRevLett.129.090502",
      sources: [
        { citation: "Arute et al., ‘Quantum supremacy using a programmable superconducting processor’, Nature 574, 505–510 (2019)", url: "https://www.nature.com/articles/s41586-019-1666-5", doi: "10.1038/s41586-019-1666-5", locator: "Abstract and main result" },
        { citation: "Pednault et al., ‘Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits’ (2019)", url: "https://arxiv.org/abs/1910.09534" },
        { citation: "Pan, Chen & Zhang, ‘Solving the Sampling Problem of the Sycamore Quantum Circuits’, Physical Review Letters 129, 090502 (2022)", doi: "10.1103/PhysRevLett.129.090502" },
      ],
    },
    {
      id: "IN-002",
      qualifiedEvent: "Boson sampling experiments — photonic quantum advantage",
      description: "Multiple groups (USTC China with Jiuzhang, Xanadu with Borealis) demonstrate quantum advantage in Gaussian boson sampling — a photonic computational task. USTC reports sampling rates 10^14 times faster than classical simulation. These experiments report substantial sampling advantages against specified classical comparators. Their robustness remains dependent on evolving classical simulation and validation methods. Although potential applications of Gaussian boson sampling have been proposed, these experiments do not establish quantum advantage on a practically relevant problem.",
      vectors: ["partial--stronger-advantage-practical-relevance-still-absent"],
      date: "2020–23",
      sourceReference: "Zhong et al., Science 370 (2020), doi:10.1126/science.abe8770; Madsen et al., Nature 606 (2022), doi:10.1038/s41586-022-04725-x",
      sources: [
        { citation: "Zhong et al., ‘Quantum computational advantage using photons’, Science 370, 1460–1463 (2020)", doi: "10.1126/science.abe8770" },
        { citation: "Madsen et al., ‘Quantum computational advantage with a programmable photonic processor’, Nature 606 (2022)", doi: "10.1038/s41586-022-04725-x" },
      ],
    },
    {
      id: "IN-003",
      qualifiedEvent: "IBM quantum utility — kicked Ising model and subsequent classical simulation",
      description: "Kim et al. (IBM, 2023, Nature) report accurate expectation values from a 127-qubit Eagle processor at circuit volumes beyond brute-force classical computation and in regimes where the particular approximate classical methods tested in the paper break down. The work introduced the term ‘quantum utility’ for useful quantum computation before fault tolerance; it did not establish that the kicked-Ising calculation was generally beyond the best classical methods. Subsequent tensor-network work, including Tindall et al., reproduced the relevant regime classically with greater accuracy and precision than the quantum result. The episode therefore provides scientifically relevant but contested performance evidence and demonstrates that the classical comparison boundary can move after a quantum result is published. It does not satisfy this record's conjunction of durable quantum advantage and practical relevance.",
      vectors: ["partial--scientific-relevance-classical-advantage-not-durable"],
      date: "2023–24",
      sourceReference: "Kim et al., Nature 618 (2023), doi:10.1038/s41586-023-06096-3; Tindall et al., PRX Quantum 5 (2024), doi:10.1103/PRXQuantum.5.010308",
      sources: [
        { citation: "Kim, Y. et al. Evidence for the utility of quantum computing before fault tolerance. Nature 618, 500–505 (2023).", url: "https://www.nature.com/articles/s41586-023-06096-3", doi: "10.1038/s41586-023-06096-3", locator: "Abstract and classical-comparison discussion" },
        { citation: "Tindall, J. et al. Efficient tensor network simulation of IBM's kicked Ising experiment. PRX Quantum 5, 010308 (2024).", url: "https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.5.010308", doi: "10.1103/PRXQuantum.5.010308", locator: "Classical tensor-network reproduction and comparison" },
      ],
    },
    {
      id: "IN-004",
      qualifiedEvent: "Google random-circuit sampling at larger scale — demonstration advantage without practical relevance",
      description: "Google's 2024 random-circuit-sampling work reports experiments up to 67 qubits and 32 cycles in a regime the authors argue is beyond existing classical-supercomputer capabilities. Separately, Google's Willow announcement reports a random-circuit-sampling benchmark completed in under five minutes and estimates an enormous classical runtime; that comparison is a company-reported estimate rather than an independently established bound. The peer-reviewed Willow surface-code paper is distinct evidence concerning below-threshold quantum error correction and is not the source of the random-circuit-sampling advantage claim. Random circuit sampling remains a demonstration task without a known direct practical application, so these results bear on the performance component but do not satisfy this record's practical-relevance requirement. They do not by themselves establish that the quantum/classical simulation gap is monotonically widening.",
      vectors: ["partial--demonstration-advantage-practical-relevance-absent"],
      date: "2024",
      sourceReference: "Morvan et al., Nature 634 (2024), doi:10.1038/s41586-024-07998-6; Google Quantum AI, Willow announcement (2024); Google Quantum AI et al., Nature 638 (2025), doi:10.1038/s41586-024-08449-y",
      sources: [
        { citation: "Morvan, A. et al. Phase transitions in random circuit sampling. Nature 634, 328–333 (2024).", url: "https://www.nature.com/articles/s41586-024-07998-6", doi: "10.1038/s41586-024-07998-6", locator: "67-qubit, 32-cycle random-circuit-sampling experiment and classical comparison" },
        { citation: "Google Quantum AI. Meet Willow, our state-of-the-art quantum chip. 9 December 2024.", url: "https://blog.google/technology/research/google-willow-quantum-chip/", locator: "Company-reported RCS benchmark and classical-runtime estimate" },
        { citation: "Google Quantum AI and Collaborators. Quantum error correction below the surface code threshold. Nature 638, 920–926 (2025).", url: "https://www.nature.com/articles/s41586-024-08449-y", doi: "10.1038/s41586-024-08449-y", locator: "Separate Willow surface-code result; contextual distinction from RCS" },
      ],
    },
    {
      id: "IN-005",
      qualifiedEvent: "Quantum simulation of physical systems — approaching practical relevance",
      description: "Multiple groups demonstrate quantum simulation results on physically motivated systems approaching practical relevance. Google Quantum AI's observation of time-crystalline eigenstate order on a quantum processor (Mi et al. 2022), IBM's variational calculations for small molecules and quantum magnets (Kandala et al. 2017), and Quantinuum's hardware calculations for simplified hydrogen-chain and iron-crystal models (Yamamoto et al. 2022) all bear on scientifically relevant problems. None unambiguously exceeds the best classical methods on a directly practical problem at the demonstrated scale. The systems remain deliberately small or simplified and classically checkable; their value is as scientific and algorithmic demonstrations rather than established practical advantage. These are among the closest parts of the pre-2025 evidence base to satisfying both components simultaneously, but the conjunction remains unconfirmed.",
      vectors: ["partial--approaching-both-components-neither-fully-satisfied-simultaneously"],
      date: "2017–22",
      sourceReference: "Mi et al., Nature 601 (2022), doi:10.1038/s41586-021-04257-w; Kandala et al., Nature 549 (2017), doi:10.1038/nature23879; Yamamoto et al., Physical Review Research 4 (2022), doi:10.1103/PhysRevResearch.4.033110",
      sources: [
        {
          "citation": "Mi et al. Time-crystalline eigenstate order on a quantum processor. Nature 601, 531–536 (2022).",
          "doi": "10.1038/s41586-021-04257-w",
          "url": "https://www.nature.com/articles/s41586-021-04257-w"
        },
        {
          "citation": "Kandala et al. Hardware-efficient variational quantum eigensolver for small molecules and quantum magnets. Nature 549, 242–246 (2017).",
          "doi": "10.1038/nature23879",
          "url": "https://www.nature.com/articles/nature23879"
        },
        {
          "citation": "Yamamoto et al. Quantum hardware calculations of periodic systems with partition-measurement symmetry verification: Simplified models of hydrogen chain and iron crystals. Physical Review Research 4, 033110 (2022).",
          "doi": "10.1103/PhysRevResearch.4.033110",
          "url": "https://doi.org/10.1103/PhysRevResearch.4.033110"
        }
      ],
    },
    {
      id: "IN-006",
      qualifiedEvent: "Google Quantum Echoes and molecular-geometry OTOC programme",
      description: "Google Quantum AI's peer-reviewed Quantum Echoes experiment measures a second-order out-of-time-order correlator (OTOC) on 65 Willow qubits and reports a comparison of about 2.1 hours of quantum execution with an estimated approximately 3.2 years on the Frontier supercomputer, roughly 13,000 times faster. A separate connected molecular-geometry study uses OTOC measurements to estimate molecular distances and angles with accuracy comparable to independent spectroscopic measurements, with Willow used to simulate the molecular OTOCs. These evidentiary components do not yet coincide at the decisive scale: the large Quantum Echoes circuits supply the reported beyond-classical performance comparison, while the molecular-geometry application is demonstrated on smaller systems that do not themselves establish quantum advantage. A 2026 analysis by Bermejo et al. reports that the tensor-network methods with belief propagation investigated in the study cannot feasibly reproduce the large Quantum Echoes experiment at the required accuracy. This conclusion is specific to the methods examined and does not establish general classical intractability. The study includes Google Quantum AI-affiliated authors and is treated as affiliated corroboration rather than independent replication. The programme therefore narrows the gap between performance and practical relevance without satisfying the record's conjunctive claim.",
      vectors: ["partial--beyond-classical-performance-and-application-relevance-separated-by-scale"],
      date: "2025–26",
      sourceReference: "Google Quantum AI et al., Nature 646 (2025) 825–830, doi:10.1038/s41586-025-09526-6; Zhang et al., arXiv:2510.19550; Bermejo et al., arXiv:2604.15427",
      sources: [
        { citation: "Google Quantum AI and collaborators. Observation of constructive interference at the edge of quantum ergodicity. Nature 646, 825–830 (2025).", url: "https://www.nature.com/articles/s41586-025-09526-6", doi: "10.1038/s41586-025-09526-6", locator: "65-qubit OTOC experiment and reported Frontier comparison" },
        { citation: "Zhang et al. Quantum computation of molecular geometry via many-body nuclear spin echoes. arXiv:2510.19550 (2025).", url: "https://arxiv.org/abs/2510.19550", locator: "Molecular distance and angle estimation using OTOCs" },
        { citation: "Bermejo et al. Tensor Networks with Belief Propagation Cannot Feasibly Simulate Google's Quantum Echoes Experiment. arXiv:2604.15427 (2026).", url: "https://arxiv.org/abs/2604.15427", locator: "Classical-simulation analysis; affiliated corroboration boundary" },
      ],
    },
    {
      "id": "IN-007",
      "qualifiedEvent": "IBM verifiable hard-circuit sampling and subsequent classical challenges",
      "description": "Martiel et al. (IBM and collaborators) report error-detected sampling with a device-dependent fidelity certificate. The 28 July 2026 preprint v1 used a 70-data-qubit, depth-70 line circuit with 468 T gates and 97 physical qubits (QAT #228; hardware fidelity lower bound 0.284 at 95% confidence). Manabe, Gu and Pan (v2, 29 October 2026, Section 5.2) computed ideal probabilities for the 2,051 already-published outputs in 37 min 16 s on 32 nodes of eight H100 GPUs each; the 10.6-minute fidelity-weighted workload is a projection, not a measured fresh-sampling run. The log-XEB proxy of 0.35034 (95% interval 0.29763–0.40305) is compatible with the hardware lower bound under the stated noise assumptions. Manabe, Gu and Pan are also coauthors of Martiel v3. The 2 September v3 reports a different 64-data-qubit, depth-73 ring circuit with 314 T gates and 76 physical qubits (QAT #245; fidelity lower bound 0.349 at 95% confidence). Qiu et al. (24 November 2026, Section VI, Table 1) actually generated fresh classical samples on eight H200 GPUs for two distinct circuits. For undoped RGS70 (#151), a timed batch of 1,726 samples took 1,265 s including scheduling, startup and scoring versus 1,950 s for the hardware; the algorithm is exact in exact arithmetic, but the implementation has no rigorous numerical error bound. For doped DCS64 (#245), 1,389 classical samples took 864 s versus 870 s for hardware, with reported classical fidelity lower bound 0.908 at 95% confidence versus 0.349 for hardware. The classical time excludes queueing, container startup and separate verification costs, so the authors regard the runtimes as equal within uncertainty, not a demonstrated six-second speed advantage. The revised 64-qubit, 277-T circuit #264 responds to this classical pressure with more early T gates and a higher rank width; Qiu et al. report that it lies beyond their demonstrated methods, not that classical simulation is impossible. These results strengthen verifiability and expose circuit-specific classical performance limits, but establish neither durable quantum advantage across the family nor practical relevance for the sampling task. The record's conjunctive claim remains unsatisfied.",
      "vectors": [
        "partial--verifiable-sampling-classical-comparison-contested-practical-relevance-absent"
      ],
      "date": "2026",
      "sourceReference": "Martiel et al., arXiv:2607.25941v1 and v3; Manabe, Gu & Pan, arXiv:2608.13110v2, §5.2; Qiu et al., arXiv:2611.32757v1, §VI and §IX; Quantum Advantage Tracker #264.",
      "sources": [
        {
          "citation": "Martiel et al. Sampling hard circuits with verifiably high fidelity. arXiv:2607.25941v1 (28 July 2026).",
          "url": "https://arxiv.org/abs/2607.25941v1",
          "locator": "Original 70-qubit, 468-T circuit and fidelity certificate (#228)."
        },
        {
          "citation": "Martiel et al. Sampling hard circuits with verifiably high fidelity. arXiv:2607.25941v3 (2 September 2026).",
          "url": "https://arxiv.org/abs/2607.25941v3",
          "locator": "Revised 64-qubit, 314-T circuit and fidelity certificate (#245)."
        },
        {
          "citation": "Manabe, Gu and Pan. Classical Simulation and Design Frontiers for IBM's Doped Clifford Sampling Experiment. arXiv:2608.13110v2 (29 October 2026).",
          "url": "https://arxiv.org/html/2608.13110v2#S5",
          "locator": "Section 5.2 and Table 1: existing-output probability evaluation, measured makespan, projected sampling workload and log-XEB."
        },
        {
          "citation": "Qiu et al. Classical sampling of verifiable graph-state quantum advantage experiments. arXiv:2611.32757v1 (24 November 2026).",
          "url": "https://arxiv.org/html/2611.32757v1#S6",
          "locator": "Sections I–II, VI (Table 1 and runtime limitations), IX: fresh sampling of #151 and #245; boundary of demonstrated methods for #264."
        },
        {
          "citation": "Quantum Advantage Tracker, Doped Clifford Sampling – T gate distribution + rank width, issue #264 (opened 10 November 2026).",
          "url": "https://github.com/quantum-advantage-tracker/quantum-advantage-tracker.github.io/issues/264",
          "locator": "Revised circuit description; 277 T gates, seven ancillas, more uniform T distribution, high rank width."
        }
      ]
    },
    {
      "id": "IN-008",
      "qualifiedEvent": "Single-consumer-GPU classical sampling submission for IBM DCS64 #245",
      "description": "Dirk Nesner (Coolblack GmbH / Qubitwerk) reports a separate classical implementation of the already classically challenged IBM DCS64 circuit #245 (64 data qubits, 76 physical qubits on IBM, depth 73, 314 T gates). On one RTX 3090 (24 GB), the reported fresh-sample generation runs each target 1,389 samples: an approximate fast mode removing three early T gates took 759 s with a reported 95% lower fidelity bound of 0.579 against the original circuit; a full-circuit mode took 1,935 s with a reported bound of 0.994 (finite precision, not mathematical exactness). Qiu et al. previously reported 864 s and a 0.908 classical lower bound on eight H200s; IBM reported 870 s and a 0.349 hardware lower bound for #245. The submitter's uniform-prefix block KL-Chernoff certification is distinct from IBM's device-dependent certificate. The one-GPU result concerns sample generation: the timer includes GPU-kernel compilation through the final sample but excludes graph/order preparation and separate full-circuit verification; an A100 was used for a separate double-precision audit of the full-circuit run. One reported generation run per configuration and non-equivalent timing boundaries preclude an established end-to-end speed advantage. The 13 December author clarification explicitly excludes the revised 277-T #264 circuit. The open QAT submission and pinned result artifacts are first-party evidence, not independently reproduced or a rederivation of the fidelity proof. The distinct contribution concerns reported classical generation resources for #245, not a refutation of #264, a family-wide conclusion, or practical relevance of the sampling task.",
      "vectors": [
        "partial--reduced-classical-sampling-resources-practical-relevance-absent"
      ],
      "date": "2026-12-05",
      "sourceReference": "Nesner, Quantum Advantage Tracker #272 (5 December 2026), pinned dcs64-rtx3090 repository, author clarification (13 December 2026).",
      "sources": [
        {
          "citation": "Dirk Nesner, Quantum Advantage Tracker #272 (5 December 2026).",
          "url": "https://github.com/quantum-advantage-tracker/quantum-advantage-tracker.github.io/issues/272",
          "locator": "Submission and comparison table for #245; reported modes, certification and timing scope; open at review."
        },
        {
          "citation": "Nesner, dcs64-rtx3090, pinned implementation and documentation.",
          "url": "https://github.com/dirknesner/dcs64-rtx3090/tree/4042b718444e833a000034d0d6ea1bf0a4e73164",
          "locator": "README, sampling protocol and timing boundaries."
        },
        {
          "citation": "Nesner, fast-mode result summary.",
          "url": "https://github.com/dirknesner/dcs64-rtx3090/blob/4042b718444e833a000034d0d6ea1bf0a4e73164/results/fast/auswertung.json",
          "locator": "1,389 samples; 759.0003 s; original-circuit reference XEB."
        },
        {
          "citation": "Nesner, fast-mode original-circuit audit.",
          "url": "https://github.com/dirknesner/dcs64-rtx3090/blob/4042b718444e833a000034d0d6ea1bf0a4e73164/results/fast/pruefung.json",
          "locator": "1,389 audited; lower bound 0.5790535."
        },
        {
          "citation": "Nesner, full-circuit result summary.",
          "url": "https://github.com/dirknesner/dcs64-rtx3090/blob/4042b718444e833a000034d0d6ea1bf0a4e73164/results/exact/auswertung.json",
          "locator": "1,389 samples; 1,935.1807 s."
        },
        {
          "citation": "Nesner, separate double-precision audit.",
          "url": "https://github.com/dirknesner/dcs64-rtx3090/blob/4042b718444e833a000034d0d6ea1bf0a4e73164/results/exact/schranke_doppelt.json",
          "locator": "A100 audit; reported lower bound 0.9942537."
        },
        {
          "citation": "Nesner, author clarification (13 December 2026).",
          "url": "https://github.com/quantum-advantage-tracker/quantum-advantage-tracker.github.io/issues/272#issuecomment-7673694866",
          "locator": "Explicit exclusion of revised #264."
        },
        {
          "citation": "IBM / University of Chicago et al., Quantum Advantage Tracker #264 (10 November 2026).",
          "url": "https://github.com/quantum-advantage-tracker/quantum-advantage-tracker.github.io/issues/264",
          "locator": "Revised circuit: depth 70, 277 T gates, more uniform T-gate distribution, linear rank width 62. Cited for circuit identity only."
        }
      ]
    },
    {
      "id": "IN-009",
      "qualifiedEvent": "Classical approximations of Willow’s 65-qubit second-order Quantum Echoes signal",
      "description": "Two December 2026 preprints report classical approximations of the off-diagonal second-order OTOC measured on Google Willow’s 65-qubit circuits. Bermejo and Cerezo report a standardized-fluctuation SNR of 2.24 against Willow in their nested coherent-core calculation. That configuration has larger absolute error against Willow than other configurations in their comparison. Cárdenas Wuttig et al. compare reduced-register predictions across all 50 circuits. A 30-worldline register reaches the authors’ expected correlation range in a few seconds per circuit on four GPUs; most signals converge by 43 worldlines, with exceptions. The reported timing applies to the 30-worldline approximation. The comparisons challenge the classical cost implied by the original Frontier estimate for reproducing the measured signal at experimental precision. Accuracy against the ideal 65-qubit correlators remains unresolved. The separate molecular-geometry workflow is outside these comparisons.",
      "vectors": [
        "contesting--classical-comparator-for-experimental-precision"
      ],
      "date": "2026-12-16",
      "sourceReference": "Bermejo and Cerezo, arXiv:2612.17283; Cárdenas Wuttig et al., arXiv:2612.25068v1.",
      "sources": [
        {
          "citation": "Bermejo and Cerezo. Coherent-core simulation of out-of-time-order correlators. arXiv:2612.17283 (December 2026).",
          "url": "https://arxiv.org/abs/2612.17283",
          "locator": "65-qubit off-diagonal second-order OTOCs; standardized fluctuations and absolute errors."
        },
        {
          "citation": "Cárdenas Wuttig et al. Classical simulation of quantum scrambling experiments. arXiv:2612.25068v1 (15 December 2026).",
          "url": "https://arxiv.org/abs/2612.25068v1",
          "locator": "Section III A, Figure 2 and Appendix 2: Google 65-qubit circuit coverage, timing, and convergence."
        }
      ]
    }
  ],

  assessments: [
    { id: "AS-001", date: "2024-01-15", pressureState: "fragmenting", verificationStage: "VS-03", summary: "The claim has not been satisfied. No quantum computer has demonstrated advantage on a problem that simultaneously meets both the performance threshold (faster than best classical methods) and the practical relevance threshold (problem has genuine scientific or commercial value at the demonstrated scale). The evidence base contains strong demonstrations of one component without the other — advantage on demonstration problems (INST-001, 002, 004) or near-advantage on relevant problems (INST-005) — but no instance yet satisfies both simultaneously. IBM's quantum utility claim (INST-003) comes closest to bridging the two, reporting results on a problem with some scientific relevance that classical simulation was disputed to match, but the classical-simulation contest remains unresolved. The pressure state is FRAGMENTING: the evidence is splitting along two separate trajectories — demonstration-problem advantage growing stronger (INST-004) and relevant-problem simulation approaching but not reaching classical intractability (INST-005) — without converging on a single instance that would resolve the claim (OQ-001).", assessorNote: null },
    { id: "AS-002", date: "2026-08-28", pressureState: "fragmenting", verificationStage: "VS-03", summary: "Quantum Echoes materially narrows the gap between demonstration advantage and useful computation without satisfying the claim. IN-006 connects a reproducible higher-order OTOC result reported as approximately 13,000 times faster than the estimated classical computation with a concrete molecular-structure workflow using related OTOC measurements. The decisive conjunction remains absent: the beyond-classical result is demonstrated on large 65-qubit Quantum Echoes circuits, while practical utility is demonstrated on smaller molecular systems that do not themselves establish advantage over the best classical methods. The 2026 tensor-network analysis further supports the classical-intractability component but is produced by Google Quantum AI-affiliated authors and is not independent replication. The pressure state therefore remains FRAGMENTING: performance and relevance have moved closer within one technical programme but still occupy separate experimental regimes. Verification remains VS-03 because the central result is published and auditable, but neither independently replicated nor operationally demonstrated on a practically relevant beyond-classical task.", assessorNote: "Bounded FR-QE-0007 impact review, 2026-08-28. Primary evidence: Google Quantum AI et al., Nature 646 (2025) 825–830, doi:10.1038/s41586-025-09526-6; Zhang et al., arXiv:2510.19550; Bermejo et al., arXiv:2604.15427. The Bermejo et al. follow-up is explicitly treated as Google-affiliated corroboration, not independent replication." },
    { id: "AS-003", date: "2026-09-17", pressureState: "fragmenting", verificationStage: "VS-03", summary: "LPR-001-D19 corrected the representation and provenance of IN-003, IN-004 and IN-006 without changing the claim's evidentiary state. IBM's 2023 utility experiment is now bounded to the classical approximations actually tested and its subsequent classical reproduction; Google's 2024 random-circuit-sampling evidence is separated from the distinct Willow surface-code result and company-reported benchmark estimates are explicitly attributed; and Quantum Echoes is represented as a programme in which reported beyond-classical performance and application relevance remain demonstrated at different scales. The corrected evidence continues to support FRAGMENTING / VS-03: strong performance evidence and meaningful application-oriented evidence exist, but no admitted instance yet establishes durable quantum advantage on a practically relevant problem at the same demonstrated scale.", assessorNote: "Corrective assessment issued after LPR-001-D19. It supersedes provenance-dependent historical characterisations in AS-001/AS-002 without rewriting their append-only text. The IBM/University of Chicago 2026 hard-circuit result surfaced during LPR-001-D19 remains outside this correction pending Normal Record Review." },
  ],

  mechanisms: [
    { id: "BN-001", type: "BOTTLENECK", description: "\"Practically relevant\" lacks an agreed operational definition. The claim requires advantage on a practically relevant problem, but no agreed standard specifies what practical relevance requires. Different researchers and communities apply different implicit thresholds: some accept scientific relevance (the problem illuminates physical phenomena); others require commercial relevance (the result has identifiable downstream economic value); others require direct application (the computation produces output usable without further classical processing). Without agreement on this threshold, positive and contesting evidence cannot be cleanly compared — the Sycamore result is supportive under some definitions of relevance and irrelevant under others. This is the same threshold-dispute bottleneck as FR-BT-0001 BN-001 and FR-AM-0004 BN-001: not measurement validity, but an undefined success threshold." },
    { id: "RM-001", type: "RESISTANCE MECHANISM", description: "The best-classical comparison can improve materially after a quantum result is published. The IBM kicked-Ising episode provides a directly sourced example: a regime beyond brute-force computation and beyond the approximations tested in the original quantum study was subsequently reproduced by stronger tensor-network methods. This does not establish that classical methods will erase every proposed quantum advantage, but it means durability must be evaluated against the best method available for the specific problem at the time of comparison." },
    { id: "AT-001", type: "ATTRACTOR", description: "First quantum computation on a practically relevant problem that establishes a durable advantage over the best contemporaneous classical method under a transparent comparison. A fault-tolerant quantum-chemistry calculation is one plausible route, but the record is not restricted to chemistry or to fault-tolerant hardware if another scientifically or commercially relevant problem satisfies both components at the demonstrated scale." },
  ],

  lineage: { items: [
    { year: "1994–2012", text: "Theoretical quantum advantage established. Shor, Grover, and related algorithms prove that quantum computers can outperform classical computers on specific problems. The claim is theoretically established; hardware cannot yet demonstrate it." },
    { year: "2019", text: "Google Sycamore — first \"supremacy\" claim. Advantage demonstrated on a demonstration problem; practical relevance contested. The claim enters the ESCALATING phase but the relevance component is immediately challenged." },
    { year: "2020–23", text: "Repeated advantage demonstrations without practical relevance; NISQ-era utility claims. IBM's 2023 utility experiment adds scientific relevance but subsequent classical tensor-network reproduction shows that the beyond-classical comparison was not durable." },
    { year: "2024", text: "Larger random-circuit-sampling experiments strengthen demonstration-problem performance claims, while the separate Willow surface-code result advances error correction. Neither establishes practical quantum advantage, and company-reported RCS runtime comparisons remain distinct from independently established bounds." },
    { year: "2025–26", text: "Quantum Echoes brings reported beyond-classical OTOC performance and molecular-geometry application work into one technical programme, but the two components remain demonstrated at different scales and independent replication of the large-circuit advantage is absent." },
  ], relatedRecords: [] },

  openQuestions: [
    { id: "OQ-001", question: "Is there a problem type that is both classically intractable at demonstrated quantum scales and practically relevant? The two trajectories (demonstration advantage, relevant-problem simulation) need to converge on a single instance. Which specific problem will first satisfy both simultaneously?", raisedDate: "2024-01-15" },
    { id: "OQ-002", question: "Could a single fault-tolerant quantum-chemistry computation beyond the best contemporaneous classical method satisfy both FR-QE-0007 and FR-QE-0006, if it also meets each record's practical-relevance and comparison requirements? Chemistry is one possible shared route, not the definition of both attractors; FR-QE-0007 is not restricted to chemistry or fault-tolerant hardware. If an event meets both claims independently, how should the Observatory represent one event serving two records? This question does not establish a new logging procedure.", raisedDate: "2024-01-15" },
    { id: "OQ-003", question: "The null measurement validity condition held. Does this constitute sufficient evidence to characterise Measurement Validity as a proxy-measurement failure mode specifically, or does the two-occurrence positive evidence (FR-BT-0002, FR-AI-0007) plus one-occurrence negative evidence (FR-QE-0007) constitute a pattern worth a Review Note?", raisedDate: "2024-01-15" },
  ],

  mutationLog: [
    {"id":"M-025","date":"2026-12-27","field":"provenance_review","from":"LPR-001-D82","to":"LPR-001-D114","note":"Legacy provenance review passed after the bounded corrections in PRs #421 and #422. FRAGMENTING / VS-03 retained. IN-009 was admitted separately through Normal Record Review #423."},
    {"id":"M-024","date":"2026-12-27","field":"instance_appended","from":"December Quantum Echoes preprints under Normal Record Review #423","to":"IN-009 admitted as classical-comparator counterevidence","note":"Operator approved. IN-006 keeps the original reported benchmark in its historical context. FRAGMENTING / VS-03 retained."},
    {"id":"M-023","date":"2026-12-27","field":"reference_corrected","from":"IN-006 broad classical-intractability interpretation and noncanonical titles","to":"Method-specific conclusion and canonical preprint titles","note":"Operator-approved D114 bounded correction. Affiliated corroboration retained; no new evidence or reassessment. FRAGMENTING / VS-03 retained."},
    {"id":"M-022","date":"2026-12-27","field":"reference_corrected","from":"IN-002 stronger-than-Sycamore and categorical no-applications wording","to":"Comparator-specific sampling advantage and unestablished practical advantage","note":"Operator-approved D114 bounded correction. Existing vector retained as authorised; stronger-advantage label is a residual legacy wording inconsistency, not a renewed comparative claim. No new evidence or reassessment."},
    {"id":"M-021","date":"2026-12-27","field":"provenance_enriched","from":"IN-008 describes #264 as the revised 277-T circuit without citing #264","to":"QAT #264 added to IN-008 sources","note":"Provenance enrichment only. The 277-T descriptor is sourced to #264; Nesner's 13 December 2026 comment is the source only for the exclusion of #264 from his #245 submission. IN-008 description, vectors, sourceReference, date and existing sources unchanged. No new evidence or reassessment; FRAGMENTING / VS-03 and AS-001–AS-003 retained."},
    {"id":"M-020","date":"2026-12-18","field":"instance_appended","from":"IN-007","to":"IN-008","note":"Operator-approved INSTANCE ONLY (PARTIAL) admission following QAT #272 screen. First-party single RTX 3090 sample generation for #245 with approximate and full-circuit modes distinguished; timing and certification boundaries retained, separate A100 audit excluded from generation timer, revised #264 explicitly outside demonstration. No independent rerun, end-to-end speed claim or practical-relevance conclusion. FRAGMENTING / VS-03, AS-001–AS-003 and provenance markers retained without reassessment. Approval and source qualifications recorded in FIP-001 DECISIONS.md and screening receipt."},
    {"id":"M-019","date":"2026-12-17","field":"instance_appended","from":"IN-006","to":"IN-007","note":"Operator-approved Normal Record Review of the hard-circuit candidate reserved in LPR-001-D19 and D82. PARTIAL admission only: distinguish Martiel v1/#228 from v3/#245, Manabe existing-output probability evaluation from Qiu fresh sampling of #151/#245, timing uncertainty and the revised #264 circuit outside Qiu's demonstrated methods. No blanket classical-intractability or practical-relevance conclusion. FRAGMENTING / VS-03 and AS-001–AS-003 retained without reassessment; all historical evidence and LPR markers preserved. Approval and source qualifications recorded in docs/programmes/FIP-001/DECISIONS.md."},
    { id: "M-018", date: "2026-11-19", field: "provenance_review", from: "LPR-001-D50", to: "LPR-001-D82", note: "Third-cycle bounded Legacy Provenance Review of all six existing instances (IN-001–IN-006). Existing structured citations and DOIs cross-checked against accessible publisher, preprint and institutional source-level material and the prior governed LPR corrections; no new source attribution guessed or evidence admitted. Prior Sycamore time-indexed comparison, photonic sampling application boundary, IBM classical-reproduction caveat, Google RCS versus Willow QEC distinction, small-model simulation limitation and Quantum Echoes scale separation retained. Some complete publisher full texts not independently accessible; no confirmed new material discrepancy in accessible evidence. No provenance enrichment required. The existing IBM/University of Chicago hard-circuit candidate remains reserved for Normal Record Review. FRAGMENTING / VS-03 unchanged; outcome verified / not_required." },
    {"id":"M-017","date":"2026-10-19","field":"reference_corrected","from":"Named citations without structured verified links","to":"Verified source links on IN-005","note":"Operator-authorised corpus audit Batch 5 / R05, increment 1. Structured provenance enrichment of already admitted citations; no new evidence or reassessment. Scientific descriptions, vectors, sourceReference, assessments, dates, relationships, review status and all prior mutations preserved. Exact field changes, verification limits and deferred work: docs/reviews/VERIFIED-SOURCE-REPAIRS-INCREMENT-1-2026-10-19.json and companion .md."},
    {"id": "M-016", "date": "2026-10-19", "field": "reference_corrected", "from": "IN-001 characterises quantum advantage as established at 2019 publication", "to": "IN-001 follows FR-QE-0001 AS-002: original comparison unresolved; later superseded", "note": "Operator-authorised corpus audit Batch 4B / R08 editorial alignment. Correct the final interpretation sentence and dependent vector reason on IN-001 to follow the existing operator-ratified FR-QE-0001 AS-002 ruling of 2026-07-22. Experimental task performance is distinguished from original practical classical infeasibility; later counter-performance is not backdated as proof of original falsity. Partial polarity, sources, dates, counts, assessments, current FRAGMENTING / VS-03 and all previous mutations are preserved. No new evidence admitted; FR-QE-0001 remains closed and untouched. Exact prior wording and basis: docs/reviews/BATCH-4B-QE-0007-SYCAMORE-2026-10-19.md."},
    { id: "M-015", date: "2026-10-14", field: "provenance_repair", from: "LPR-001-D50 pending", to: "LPR-001-D50 completed", note: "Operator-approved bounded attribution correction completed for IN-006. The structured Nature citation title attached to DOI 10.1038/s41586-025-09526-6 was corrected from the noncanonical title Quantum echoes and the computational complexity of many-body dynamics to the DOI-resolved title Observation of constructive interference at the edge of quantum ergodicity. DOI, URL, locator, sourceReference, evidence description, vectors, assessment, Pressure State and Verification Stage remain unchanged. provenanceOutcome advanced to discrepancies_corrected and provenanceRepairStatus to completed." },
    { id: "M-014", date: "2026-10-14", field: "provenance_review", from: "LPR-001-D19", to: "LPR-001-D50 REVIEW REQUIRED", note: "Second-cycle LPR audited all six evidence instances. IN-001 through IN-005 were source-verified. IN-006 is substantively bounded correctly, but its structured Nature citation gives DOI 10.1038/s41586-025-09526-6 a noncanonical title; the DOI resolves to Observation of constructive interference at the edge of quantum ergodicity. The attribution defect is left unchanged pending operator-approved bounded correction. No verification-stage discrepancy and no new Record Review candidate." },
    {
      "id": "M-013",
      "date": "2026-10-08",
      "field": "reference_corrected",
      "from": "Stale explanatory cross-reference, regimen or count premise",
      "to": "Explanatory fields aligned with existing record-specific evidence and corpus boundaries",
      "note": "Editorial Correction (GP-001), second consistency batch: openQuestions.1.question aligned with existing admitted evidence, corrected cross-references and the dated corpus checkpoint. No new evidence, reassessment, taxonomy or logging procedure. Claims, instances, assessments, status, provenance metadata, original question IDs and raised dates, and prior mutations unchanged. Previous values and source basis: docs/reviews/MCP-SECONDARY-CONSISTENCY-REPAIR-2026-10-08.json."
    },
    { id: "M-012", date: "2026-09-17", field: "provenance_corrected", from: "LPR-001-D19 discrepancies", to: "PASS-AFTER-CORRECTION", note: "LPR-001-D19 bounded correction: repaired IN-003, IN-004 and IN-006; added confidently established structured provenance; separated IBM's tested classical-comparison boundary from stronger legacy claims; separated Google's random-circuit-sampling evidence from the distinct Willow surface-code result and attributed company benchmark estimates; reconstructed the Quantum Echoes source chain and scale boundary; narrowed RM-001; generalised AT-001 to the claim's actual conjunction; repaired lineage; and appended AS-003 rather than rewriting historical assessments. The IBM/University of Chicago 2026 hard-circuit result remains a separate Normal Record Review candidate. Pressure State remains FRAGMENTING; Verification Stage remains VS-03." },
    { id: "M-011", date: "2026-09-17", field: "provenance_review", from: "—", to: "LPR-001-D19 REVIEW REQUIRED", note: "LPR-001-D19 audited all six evidence instances. IN-001, IN-002 and IN-005 were substantially verified against their cited source chains; IN-003 and IN-004 contain overbroad or conflated classical-comparison/Willow representations; IN-006 contains a source-chain and representation package requiring bounded reconstruction before structured provenance is added. One new Normal Record Review candidate was surfaced: IBM and University of Chicago, Sampling hard circuits with verifiably high fidelity (30 July 2026); it was not admitted through LPR-001." },
    {"id":"M-010","date":"2026-09-06","field":"description_restored","from":"Legacy ingestion cutoffs: mechanisms:BN-001, mechanisms:RM-001, mechanisms:AT-001","to":"Source-restored complete descriptions","note":"Editorial Correction (GP-001), RENDER-PILOT-001 content restoration: restored BN-001, RM-001, AT-001 from FR_QE_0007_quantum_advantage_practical.html (Drive file 1qCC0WcnKOMiutuuqh5ah_6wXPN0X2SQs). Each damaged value was a verified prefix of the recovered source after the existing FR-MF to FR-AM identifier migration. Restored the omitted remainder using the original converter text normalization; no inferred completion. Existing later corrections retained. Restoration recovers historical wording and does not reaffirm it as the current assessment. Assessments, evidence instances, open questions, claim, status and rendering eligibility unchanged. Source hashes and field receipt: docs/reviews/render-pilot-content-restoration.json; current-assessment compatibility review: docs/reviews/RENDER-PILOT-001-CONTENT-RESTORATION.md."},
    { id: "M-009", date: "2026-08-29", field: "provenance_enriched", from: "—", to: "PROVENANCE-ENRICHED", note: "PA-002 Provenance Enrichment: structured sources[] added to IN-001 and IN-002; evidentiary prose and assessment unchanged." },
    { id: "M-008", date: "2026-08-28", field: "reference_corrected", from: "IN-001–IN-005 lacked instance references; IN-005 misidentified Mi et al. as a superconducting-material phase-transition study", to: "IN-001–IN-006 carry stable references; IN-005 reconstructed from Mi, Kandala and Yamamoto", note: "GP-001 provenance and description correction following the bounded three-record source/DOI audit. IN-005 had conflated the superconducting processor substrate with the simulated phenomenon and incorrectly attributed a superconducting-material phase transition to Mi et al. The instance now states the verified time-crystal, small-molecule/quantum-magnet and simplified hydrogen-chain/iron-crystal results. AS-001 and AS-002 remain preserved; the correction does not alter their conjunction analysis. Pressure State FRAGMENTING and Verification Stage VS-03 are explicitly retained." },
    { id: "M-007", date: "2026-08-28", field: "assessment_issued", from: "AS-001", to: "AS-002", note: "AS-002 issued following the bounded FR-QE-0007 impact review. Pressure State FRAGMENTING and Verification Stage VS-03 retained. Quantum Echoes narrows the separation between beyond-classical performance and practical relevance, but the two thresholds remain demonstrated in different experimental regimes; Google-affiliated follow-up analysis is not treated as independent replication. No existing assessment, instance, mechanism, open question, or related record modified." },
    { id: "M-006", date: "2026-08-28", field: "instance_appended", from: "IN-005", to: "IN-006", note: "IN-006 appended — Google Quantum Echoes and the connected molecular-geometry OTOC programme. Classified as partial evidence: reproducible beyond-classical performance and practical application relevance are both present within the programme but not at the same demonstrated scale. Instance logged before AS-002; no state or verification-stage change at this step." },
    { id: "M-005", date: "2024-01-15", field: "programme_panel_added", from: "—", to: "PROGRAMME-PANEL-ADDED", note: "" },
    { id: "M-004", date: "2024-01-15", field: "null_condition_met", from: "—", to: "NULL-CONDITION-MET", note: "" },
    { id: "M-003", date: "2024-01-15", field: "assessment_issued", from: "—", to: "ASSESSMENT-ISSUED", note: "" },
    { id: "M-002", date: "2024-01-15", field: "instances_logged", from: "—", to: "INSTANCES-LOGGED", note: "" },
    { id: "M-001", date: "2024-01-15", field: "record_created", from: "—", to: "RECORD-CREATED", note: "" },
  ],

  status: "open",
};