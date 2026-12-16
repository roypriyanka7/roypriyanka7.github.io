// ─────────────────────────────────────────────────────────────────────────────
// home.js — About Me page (index.html)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Home / About ──────────────────────────────────────────────────────────
  about: [
    'I am a Master’s student at the <a href="https://www.uoguelph.ca/" target="_blank" rel="noopener">University of Guelph</a> located in Ontario, Canada. I am working with <strong>Dr. Edward R. Sykes</strong> as a graduate research assistant at the AI Lab. My research focuses on <strong>neurodegenerative diseases</strong>, particularly <strong>Parkinson’s Disease</strong>, and involves small, imbalanced tabular and brain image datasets. I am set to defend my thesis this winter.',
    'I am passionate about exploring <strong>Artificial Intelligence (AI) and Machine Learning (ML)</strong> in the context of <strong>Generative AI and Explainable Biomedical Healthcare</strong>, with an emphasis on developing diagnostic tools, personalized treatment planning, and medical image analysis. I’ve received the prestigious <strong>Dean’s Merit List</strong> award <strong>twice</strong> during my bachelor’s degree.',
    'I am <strong>actively seeking fully funded PhD positions</strong> in areas such as <strong>Explainable AI, AI for Health, and Computer Vision for medical image computing</strong>. My objective is to integrate AI with neuroscience to enhance understanding of brain dynamics and advance neurotechnology. If you’re interested in collaboration, I would love to <a href="contact.html#contact">hear from you</a>.',
    'I am also a Lecturer in the Department of Computer Science and Engineering at <a href="https://siu.edu.bd/teacher/Priyanka%20Roy/ODQ=" target="_blank" rel="noopener">Sylhet International University</a>, Bangladesh, currently on study leave.',
  ],
  // Read-aloud player in the About Me section. It reads the paragraphs above and
  // the "About my name" note straight from the page, so editing them updates the audio.
  readAloud: true,
  nameNote:
    'If you are curious, Priyanka (प्रियंका) is a Sanskrit name that means the one who is lovable to everyone! I grew up in a traditional Hindu family in Sylhet, often called the \'Second London\'. Though my first language is Bengali (বাংলা), I am also proficient in English and Hindi (हिन्दी).',

  // News & Highlights. Newest first. Each item:
  //   date: "DD.MM.YYYY", badge: "Accepted", text: "… (HTML allowed) …", link: { label, url } (optional)
  //   image: "assets/img/…"  (optional) → shown at the right, taking 20% of the row; without it the text uses the full width
  // Pinned items (pinned: true) appear as cards above the list and are not repeated in it.
  //   The row always has 4 card-sized slots: pinned cards fill them from the left and unused
  //   slots stay empty (invisible). At most `pinnedMax` (4) are shown, the first ones in the list.
  //   A card shows: image (if any) → title (headline) → summary (1–2 lines). If title/summary
  //   are missing, the card falls back to `text`, cut to a few lines.
  pinnedMax: 4,
  news: [
    { date: "24.11.2026", text: "Successfully completed my Public Seminar entitled <em><b> “Do Synthetic Patients Generalize? A Cross-Dataset Evaluation for Voice-Based Parkinson’s Classification\” </b></em>", pinned: true, image: "assets/img/sem_talk.webp", link: { label: "News Link", url: "https://ailab.uoguelph.ca/research/" } },
    { date: "26.06.2025", badge: "Accepted", text: "A recent collaborative work with my student Fuad Hasan titled <em>‘Towards A Machine Learning-Enabled Framework for Cybersecurity Threat Detection in Telesurgery’</em> has been accepted for presentation at the IEEE CS BDC Summer Symposium 2025 ✨", link: { label: "Website", url: "https://ss25.ieeecsbdc.org/" } },
    { date: "27.03.2025", badge: "Published", pinned: true, image: "assets/img/cervical-1.webp", title: "Interpretable AI for Cervical Cancer Risk Analysis", summary: "Journal article now online in SAGE Digital Health ✨ [IF 2.9, Q2]", text: "My journal article, <em>‘Interpretable Artificial Intelligence (AI) for Cervical Cancer Risk Analysis Leveraging Stacking Ensemble and Expert Knowledge’</em>, is available online now ✨ [Impact factor: 2.9, Q2]", link: { label: "Read Here", url: "https://journals.sagepub.com/doi/10.1177/20552076251327945" } },
    { date: "19.02.2025", badge: "Accepted", text: "A new journal article has been accepted for publication in the SAGE Digital Health journal ✨ [Impact factor 2.9, Q2]" },
    { date: "27.09.2024", badge: "Accepted", pinned: false, image: "assets/img/brain-imbalance.webp", title: "Undergraduate Thesis Accepted in PLoS ONE", summary: "My brain tumor classification thesis will appear in PLoS ONE [Impact factor 2.9, Q1]", text: "My undergraduate final semester thesis has been accepted for publication in the PLoS ONE journal. [Impact factor 2.9, Q1]", link: { label: "Read More", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0310748" } },
    { date: "07.05.2024", badge: "New Role", text: "Starting my new role as a tenure track faculty member in the department of Computer Science & Engineering at Sylhet International University, Bagbari, Sylhet - 3100." },
  ],

  // icons (filled): network, brain, heart, eye, bulb, wave
  researchDomains: [
    { title: "Applied ML / Deep Learning", icon: "network" },
    { title: "Neurodegenerative Diseases (Parkinson's, Alzheimer's, Dementia)", icon: "brain" },
    { title: "Biomedical & AI4Health", icon: "heart" },
    { title: "Computer Vision & Generative AI", icon: "eye" },
    { title: "eXplainable AI (XAI)", icon: "bulb" },
    { title: "Signal Processing", icon: "wave" }
  ],
});
