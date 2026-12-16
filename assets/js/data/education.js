// ─────────────────────────────────────────────────────────────────────────────
// education.js — Education & Awards page (education.html)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Education ─────────────────────────────────────────────────────────────
  // details: extra lines under the degree (label + text)
  education: [
    {
      org: "University of Guelph",
      place: "Ontario, Canada",
      degree: "Master of Science",
      period: "Academic Year: 2025–2027 (On-going)",
      logo: "assets/img/logos/uofG.webp",
      details: [
        { label: "Program", text: "Computer Science (Artificial Intelligence)" },
      ],
    },
    {
      org: "Hajee Mohammad Danesh Science and Technology University (HSTU)",
      place: "Dinajpur, Bangladesh",
      degree: "Bachelor of Science (Engineering)",
      period: "Academic Year: 2018–2021",
      logo: "assets/img/logos/hstu.webp",   // add this file to show the HSTU logo
      details: [
        { label: "Major", text: "Computer Science and Engineering" },
        { label: "CGPA", text: "3.731 (on a scale of 4.00)" },
      ],
    },
  ],

  // ── Awards & Recognitions ─────────────────────────────────────────────────
  // academic: { title, org, period, desc }. desc may use <b>…</b> for bold text.
  // extracurricular: one line per award.
  awards: {
    academic: [
      {
        title: "Best Technical Presentation Award",
        org: "School of Computer Science, University of Guelph",
        period: "Winter 2026",
        desc: "Recipient of the course-ending “Best Technical Presentation Award” in <b>CIS*6890: Technical Communications and Research Methodology</b> for effective technical communication and presentation skills among a cohort of 27 graduate students.",
      },
      {
        title: "Dean’s Merit List Award",
        org: "Faculty of CSE, HSTU",
        period: "Academic Year: 2020 & 2021",
        desc: "Received the Dean’s Merit List Award for <b>two consecutive academic years</b>, fully funded by the Faculty of CSE at HSTU. This award is given to students demonstrating the highest academic dedication and excellence.",
      },
      {
        title: "Board Merit Scholarship Award",
        org: "Sylhet Board of Intermediate & Secondary Education",
        period: "2016",
        desc: "Secured <b>7th position</b> in the entire Sylhet division in the HSC exam and was awarded a prestigious board scholarship (merit), which provided a <b>full tuition fee waiver</b> for my bachelor’s degree at HSTU.",
      },
    ],
    extracurricular: [
      "Best Delegate Award (Clash of Diplomats, 2020, HSTU Model United Nations Association)",
      "Outstanding Delegate Award (BUFTIMUN, 2020, BGMEA University of Fashion & Technology Model UN Association (BUFTMUNA))",
      "Special Mention Award (BUGMUN, 2020, BRAC University Model United Nations)",
      "Special Mention Award (LUIMUN, 2019, Leading University Model United Nations)",
      "Director of Delegate Affairs (HSTUIMUN, 2019, HSTU Model United Nations Association)",
    ],
  },
});
