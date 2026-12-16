// ─────────────────────────────────────────────────────────────────────────────
// site.js — shared details used on every page (name, photo, links, footer date, stats)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

// Loaded first: the other data files add their page content to SITE.
var SITE = {
  // ── Identity ──────────────────────────────────────────────────────────────
  name: "Priyanka Roy",
  initials: "PR",
  pronouns: "She/Her",
  tagline: "Aspiring PhD Applicant",
  role: "Master's Student & Graduate Research Assistant, School of Computer Science",
  university: "University of Guelph",
  universityUrl: "https://www.uoguelph.ca/",
  heroBio:
    'Exploring <span class="highlight">Explainable AI</span>, <span class="highlight">Machine Learning</span> and ' +
    '<span class="highlight">AI4Health</span> — building trustworthy diagnostic tools for neurodegenerative diseases.',
  // Typewriter line under your name. "I am a" stays fixed; these phrases are
  // typed one after another. Start each with a consonant sound so "a" reads correctly.
  typewriter: [
    "Computer Science and Engineering graduate of HSTU...",
    "researcher in Explainable AI, AI4Health & Neurodegenerative Diseases...",
    "Master's student at the University of Guelph...",
    "graduate research assistant at the AI Lab...",
    "proud daughter...",
  ],
  photo: "assets/img/profile.webp",          // your portrait (square works best; .jpg/.png/.webp all work)
  nameAudio: "assets/docs/priyanka-roy.mp3", // optional audio intro; set to "" to hide
  lastUpdated: "December 2026",

  quote: {
    text: "We are what our thoughts have made us; so take care about what you think. Words are secondary. Thoughts live; they travel far.",
    author: "Swami Vivekananda",
  },

  stats: [
    { value: "2", label: "Journals" },
    { value: "4", label: "Conference Papers" },
    { value: "2", label: "Book Chapters" },
    { value: "2", label: "Under Review" },
  ],

  // Menu tabs in the top bar: true = show, false = hide. "About Me" (home) is always shown.
  // Hiding a tab only removes it from the menu; the page itself still works if linked to.
  navPages: {
    research:   true,   // Research
    education:  true,   // Academics
    experience: true,   // Experience
    projects:   true,   // Expertise
    blog:       false,  // Blog (hidden for now; set to true when the page is ready)
    contact:    true,   // Contact
  },

  links: [
    { key: "email",        label: "Email",          url: "mailto:priyanka.roy1202@gmail.com" },
    { key: "cv",           label: "Curriculum Vitae", url: "https://drive.google.com/file/d/1J8Xypj4Jj7k5ExE9IxsTjJ59jRPOa3N4/view?usp=sharing" },
    { key: "linkedin",     label: "LinkedIn",       url: "https://www.linkedin.com/in/priyankaroy07/" },
    { key: "github",       label: "GitHub",         url: "https://github.com/roypriyanka7" },
    { key: "scholar",      label: "Google Scholar", url: "https://scholar.google.com/citations?user=wAvjxnIAAAAJ&hl" },
  ],

  emails: ["priyanka.roy1202@gmail.com"],
};
