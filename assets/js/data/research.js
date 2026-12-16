// ─────────────────────────────────────────────────────────────────────────────
// research.js — Research page (research.html) and Publications by Theme (themes.html)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Research page ─────────────────────────────────────────────────────────
  // "Current Active Projects" cards on the Research page. Clicking a card opens
  // themes.html, which lists every publication whose `theme` matches the card's id.
  // image: a representative figure, e.g. "assets/img/theme-xai.webp" (empty = placeholder).
  researchThemes: [
    {
      id: "parkinsons",
      title: "Parkinson's Disease",
      desc: "Using MRI images and gait data to detect Parkinson's disease earlier, track its progression, and support timely diagnosis & personalized treatment.",
      image: "assets/img/theme-parkinsons.webp",
      // Shown on themes.html while this theme has no listed publications (optional)
      emptyTitle: "2 manuscripts under review",
      emptyText: "Details will be shared once the papers are published.",
    },
    {
      id: "small-medical-dataset",
      title: "Small Medical Dataset",
      desc: "Building reliable models from small, highly imbalanced medical datasets, using data balancing and generative augmentation so they generalize to new patients.",
      image: "assets/img/theme-small-medical-dataset.webp",
    },
    {
      id: "xai",
      title: "Explainable AI",
      desc: "Making AI decisions transparent and interpretable for clinicians, using explanation tools and expert knowledge.",
      image: "assets/img/theme-xai.webp",
    },
  ],

  // type: "journal" | "conference" | "chapter"; featured: shown on Home
  // highlight: true → a journal article gets the big card (figures, note, tags) on the
  //   Research page; journal articles without it are listed as short cards below them.
  // theme: id from researchThemes above (or a list, e.g. ["small-medical-dataset", "parkinsons"])
  publications: [
    {
      type: "journal", featured: true, highlight: true, theme: ["xai"],
      title: "Interpretable artificial intelligence (AI) for cervical cancer risk analysis leveraging stacking ensemble and expert knowledge",
      authors: "<strong>Roy, P.</strong>, Hasan, M., Islam, M.R., Uddin, M.P.",
      venue: "Digital Health (SAGE), vol. 11, p. 20552076251327945, Mar. 2025 · DOI: 10.1177/20552076251327945 · Impact factor 2.9 (Q2)",
      note: "This study addresses real-world challenges in predicting early-stage Cervical Cancer, achieving 98% accuracy and a 0.995 AUC score with a robust stacking ensemble model. Using interpretability tools such as SHAP, LIME, ELI5, and DT surrogate models enhanced transparency, identifying influential features like age, hormonal contraceptives, and STDs. Integrating expert feedback through interviews helped rank features and assess their impact, increasing eXplainability, reliability, and clinical relevance. This approach bridges AI and healthcare, promoting model acceptance and adoption in clinical practice.",
      tags: ["Stacking Ensemble", "SHAP", "LIME", "ELI5", "Expert Knowledge"],
      links: { "Read": "https://journals.sagepub.com/doi/10.1177/20552076251327945" },
      images: ["assets/img/cervical-1.webp", "assets/img/cervical-2.webp", "assets/img/cervical-3.webp"],
    },
    {
      type: "journal", featured: true, highlight: true, theme: ["small-medical-dataset", "xai"],
      title: "An explainable ensemble approach for advanced brain tumor classification applying Dual-GAN mechanism and feature extraction techniques over highly imbalanced data",
      authors: "<strong>Roy, P.</strong>, Srijon, F.M.S., Bhowmik, P.",
      venue: "PLoS ONE, vol. 19, no. 9, p. e0310748, Sep. 2024 · DOI: 10.1371/journal.pone.0310748 · Impact factor 2.9 (Q1)",
      note: "We introduce a novel and reliable pipeline leveraging WGAN-GP and Real-ESR GANs with deep feature extraction methods to significantly enhance the accuracy of brain tumor classification from MRI images. Our approach effectively addresses challenges posed by highly imbalanced data and demonstrates strong generalizability, achieving superior accuracy compared to state-of-the-art deep learning models. These results underscore the potential of our proposed mechanism to improve computer-aided early-stage brain tumor diagnosis. Moreover, our study focuses on achieving high classification accuracy while prioritizing stable performance. By incorporating Grad-CAM, we enhance the transparency and interpretability of the overall classification process. This research identifies the most relevant and contributing parts of the input images toward accurate outcomes enhancing the reliability of the proposed pipeline.",
      tags: ["WGAN-GP", "Real-ESRGAN", "DeepEFE", "Grad-CAM", "MRI"],
      links: { "Read": "https://dx.plos.org/10.1371/journal.pone.0310748", "Code": "https://github.com/roypriyanka7/Brain-Tumor-Classification" },
      images: ["assets/img/brain-imbalance.webp", "assets/img/brain-dualgan.webp", "assets/img/brain-deepefe.webp"],
      captions: ["The Imbalanced Nature of the Dataset", "Proposed Dual-GAN Mechanism", "Proposed DeepEFE Model for Feature Extraction"],
    },
    {
      type: "journal", highlight: false, theme: ["small-medical-dataset"],
      title: "Mitigating classification discrepancies in cesarean section using robust data balancing and domain-informed explanations",
      authors: "Islam, M.R., Hasan, M., <strong>Roy, P.</strong>, Uddin, M.P., Hajek, P. and Abedin, M.Z.",
      venue: "Biomedical Signal Processing and Control, vol. 120, pp. 110229, Apr. 2026 · DOI: 10.1016/j.bspc.2026.110229 · Impact factor 5.7",
      links: { "Read": "https://doi.org/10.1016/j.bspc.2026.110229" },
    },
    {
      type: "conference", theme: "xai",
      title: "Towards A XAI-Enhanced Machine Learning Framework for Unmasking Cybersecurity Threats with Intelligent Feature Scoring in Telesurgery",
      authors: "Hasan, F., <strong>Roy, P.</strong>, Goni, A.",
      venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN), Chattogram, Bangladesh, 2026, pp. 1–6 · DOI: 10.1109/QPAIN69676.2026.11546513",
      links: { "Read": "https://ieeexplore.ieee.org/abstract/document/11546513" },
    },
    { type: "conference", theme: "xai", title: "Cervical Cancer Classification using Machine Learning with Feature Importance and Model Explainability",
      authors: "Hasan, M., <strong>Roy, P.</strong>, Nitu, A.M.",
      venue: "2022 4th International Conference on Electrical, Computer & Telecommunication Engineering (ICECTE), Rajshahi, Bangladesh, 2022, pp. 1–4 · DOI: 10.1109/ICECTE57896.2022.10114548", links: { "Read": "https://ieeexplore.ieee.org/abstract/document/10114548" } },
    { type: "conference", theme: "small-medical-dataset", title: "An Ensemble Machine Learning Approach with Hybrid Feature Selection Technique to Detect Thyroid Disease",
      authors: "<strong>Roy, P.</strong>, Srijon, F.M.S., Hasan, M., Bhowmik, P., Nitu, A.M.",
      venue: "Proceedings of the 2nd International Conference on Big Data, IoT and Machine Learning, Lecture Notes in Networks and Systems, Springer, 2024, pp. 379–394 · DOI: 10.1007/978-981-99-8937-9_26", links: { "Read": "https://link.springer.com/chapter/10.1007/978-981-99-8937-9_26" } },
    { type: "conference", featured: true, title: "Efficient Deep Learning Technique for Rice Leaf Disease Detection: A Light-Weight Model Approach",
      authors: "<strong>Roy, P.</strong>, Sristy, F.M.S., Srijon, F.M.S.",
      venue: "2024 3rd International Conference on Advancement in Electrical and Electronic Engineering (ICAEEE), Gazipur, Bangladesh, 2024, pp. 1–6 · DOI: 10.1109/ICAEEE62219.2024.10561856", links: { "Read": "https://ieeexplore.ieee.org/abstract/document/10561856" } },
    { type: "conference", theme: [ "xai"], title: "An Interpretable Machine Learning Approach for Identification of the Risk Factors of Early-Stage Overweight and Obesity",
      authors: "<strong>Roy, P.</strong>, Tipu, A.D.",
      venue: "2024 3rd International Conference on Advancement in Electrical and Electronic Engineering (ICAEEE), Gazipur, Bangladesh, 2024, pp. 1–6 · DOI: 10.1109/ICAEEE62219.2024.10561666", links: { "Read": "https://ieeexplore.ieee.org/abstract/document/10561666" } },
    { type: "chapter", theme: "xai", title: "An Evidence-based Explainable AI Approach for Analyzing the Influence of CO2 Emissions on Sustainable Economic Growth",
      authors: "<strong>Roy, P.</strong>, Tipu, A.D., Hasan, M., Uddin, M.P.",
      venue: "Machine Learning Technologies on Energy Economics and Finance, International Series in Operations Research & Management Science, Springer, 2025, pp. 147–173 · DOI: 10.1007/978-3-031-94862-6_7",
      links: { "Read": "https://doi.org/10.1007/978-3-031-94862-6_7" } },
    { type: "chapter", title: "Improving the Analysis of CO2 Emissions with a Filter and Imputation-Based Processing Method",
      authors: "Tipu, A.D., <strong>Roy, P.</strong>, Uddin, M.P., Hasan, M.",
      venue: "Machine Learning Technologies on Energy Economics and Finance, International Series in Operations Research & Management Science, Springer, 2025, pp. 99–128 · DOI: 10.1007/978-3-031-95099-5_5",
      links: { "Read": "https://doi.org/10.1007/978-3-031-95099-5_5" } },
  ],

  reviewer: [
    { name: "IEEE Access", year: "2025", url: "https://open.ieee.org/publishing-options/ieee-access/" },
    { name: "Biomedical Signal Processing and Control", year: "2024", url: "https://www.sciencedirect.com/journal/biomedical-signal-processing-and-control" },
    { name: "International Journal of Machine Learning and Cybernetics", year: "2023", url: "https://link.springer.com/journal/13042" },
  ],
  researcherId: { label: "WOS ResearcherID: MEO-0565-2025", url: "https://www.webofscience.com/wos/author/record/MEO-0565-2025" },
  talks: [
    { title: "Seminar on Research for Higher Education", where: "Tech Tribe Computer Club, Teesta University, Rangpur, Bangladesh", year: "2024" },
  ],
  collaborationNote: "Actively looking for Research Collaboration!",
});
