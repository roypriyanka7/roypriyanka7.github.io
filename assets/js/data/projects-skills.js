// ─────────────────────────────────────────────────────────────────────────────
// projects-skills.js — Projects & Skills page (projects.html)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Projects page ─────────────────────────────────────────────────────────
  projects: [
    {
      name: "ARKBook",
      subtitle: "University One Touch Away",
      desc: "An Android app bringing university resources together: an admin home view, student resource requests, notes, course content uploads and a news page.",
      tags: ["Java", "XML", "SQLite", "Room", "Firebase", "Android Studio"],
      image: "assets/img/arkbook.webp",
    },

    {
      name: "HOPE",
      subtitle: "HSTU Online Platform for Education",
      desc: "HOPE is a web-based MOOC platform for e-learning with dedicated roles for Students, Teachers, and Administrators. Facilitated the delivery of diverse educational content, including video lectures, quizzes, assignments, and course materials, to enhance learner engagement through a seamless and interactive learning experience.",
      tags: ["Java", "Spring Boot", "Vue.js", "MySQL", "HTML/CSS/JS", "npm"],
      image: "assets/img/hope.webp",
    },
    // {
    //   name: "ARKNews",
    //   subtitle: "Android Based News App for Fast and Adfree Experience",
    //   desc: "An ad-free Android news reader with categories, favourite channels, filters, reading history and multilingual settings. Developed with Prashant Karna, Karma Jimpa and Amrita Das Tipu.",
    //   tags: ["Java", "XML", "SQLite", "Room", "Android Studio", "NewsAPI"],
    //   image: "",
    // },
    // {
    //   name: "Blood.Net",
    //   subtitle: "A Desktop Application for Blood Management",
    //   desc: "A blood bank management desktop application for registering and searching donors, tracking blood stock and handling blood requests.",
    //   tags: ["JavaFX", "Java", "XAMPP", "NetBeans", "MySQL"],
    //   url: "https://github.com/roypriyanka7/Blood.Net--A-Blood-Bank-Management-System",
    //   image: "",
    // },
    
  ],
  otherProjects: [
    { name: "Blood.Net", desc: "A Desktop Application for Blood Management", url: "https://github.com/roypriyanka7/Blood.Net--A-Blood-Bank-Management-System" },
    { name: "Heart Disease Prediction", desc: "Machine Learning", url: "https://github.com/roypriyanka7/Heart_Disease_Prediction_ML" },
    { name: "Dextor", desc: "A Platform Independent Learning Application" },
    { name: "ARKNews", desc: "Android Based News App for Fast and Adfree Experience"},
    { name: "My Perfect Calendar", desc: "A Multi-purpose Schedule Management Application", url: "https://github.com/roypriyanka7/MY-Perfect-Calendar" },
    { name: "Skoda Used Car Analysis", desc: "Machine Learning", url: "https://github.com/roypriyanka7/Skoda_Used_Car_Analysis" },
    { name: "Bouncing Ball Game", desc: "A small interactive game" },
    { name: "Catch It", desc: "A Simple Scratch Game", url: "https://github.com/roypriyanka7/CatchIt-Scratch-Game" },
  ],
  projectsQuote: "I have worked on several academic projects and practiced the fundamental software development rules. These projects have allowed me to collaborate effectively in teams, develop leadership skills, and apply theoretical knowledge to practical scenarios.",
  // ── Skills & Certifications page ──────────────────────────────────────────
  skills: [
    {
      title: "Programming, Frameworks & Web Technology",
      items: [
        { name: "Python, MySQL, Pandas, Numpy, Scikit-Learn", level: 100 },
        { name: "C, C++, Java", level: 93 },
        { name: "HTML, CSS, JavaScript", level: 100 },
        { name: "Vue.js, Tensorflow, Keras", level: 94 },
        { name: "Git & GitHub, Jupyter Notebook, VSCode", level: 100 },
      ],
    },
    {
      title: "Interpersonal Skills",
      items: [
        { name: "Leadership & Negotiation", level: 100 },
        { name: "Team Work & Communication", level: 96 },
        { name: "Critical Thinking & Problem Solving", level: 98 },
        { name: "Discipline", level: 100 },
        { name: "Patience", level: 96 },
      ],
    },
  ],
  certIntro: "Although I have completed several online courses from various MOOC platforms, here I have listed only a few of them...",
  certifications: [
    {
      group: "Coursera — Specializations & Professional Certificates",
      items: [
        { name: "Python for Everybody", date: "Nov 2, 2020", url: "https://coursera.org/verify/specialization/946KT5H4ESZL" },
        { name: "AI for Medicine", date: "Oct 22, 2020", url: "https://coursera.org/verify/specialization/ECTEV6KT6876" },
        { name: "Google IT Support", date: "Mar 21, 2021", url: "https://coursera.org/verify/professional-cert/YV4K3JTZDUV5" },
        { name: "Deep Learning", date: "Jan 7, 2021", url: "https://coursera.org/verify/specialization/T82486UZEQHZ" },
      ],
    },
    {
      group: "Coursera — Courses",
      items: [
        { name: "Introduction to the Biology of Cancer", date: "Sep 29, 2020", url: "https://coursera.org/verify/DQWKM3VNNGJB" },
        { name: "Data Science Math Skills", date: "Nov 28, 2020", url: "https://coursera.org/verify/X9HYT4HD3VLH" },
        { name: "Web Application Technologies and Django", date: "Nov 28, 2020", url: "https://coursera.org/verify/QKLU7DQ64RSC" },
        { name: "Machine Learning", date: "Nov 13, 2020", url: "https://coursera.org/verify/GHWRVS9FGVPR" },
        { name: "Python Programming Essentials", date: "Dec 5, 2020", url: "https://coursera.org/verify/3HB3CB59BHEL" },
        { name: "Practical Machine Learning", date: "Dec 29, 2020", url: "https://coursera.org/verify/F7XX2UQHGVDC" },
      ],
    },
    {
      group: "DataCamp",
      items: [
        { name: "Python Data Fundamentals", date: "Skill Track Completed", url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/117e7852ccc56b8c5e33c45afc1edd3087346890" },
        { name: "Python Toolbox", url: "https://www.datacamp.com/statement-of-accomplishment/course/bf8840db93cdd091bca92e639bf488b465c0d079?raw=1" },
        { name: "Ensemble Methods in Python", url: "https://www.datacamp.com/statement-of-accomplishment/course/bff9236e982c9774921077edc7b3d53d311c2207?raw=1" },
        { name: "Data Processing in Shell", url: "https://www.datacamp.com/statement-of-accomplishment/course/308c4f9bbc5f9b65dcb399459f8f7fa188b7e018?raw=1" },
      ],
    },
    {
      group: "Others",
      items: [
        { name: "CS50's Introduction to Artificial Intelligence with Python", date: "Harvard CS50", url: "https://cs50.harvard.edu/certificates/25d8e8b0-ee1d-4122-9786-fe99ad51cad8" },
        { name: "SQL (Intermediate)", date: "HackerRank", url: "https://www.hackerrank.com/certificates/a45ab10ae9da" },
        { name: "Data Science: Machine Learning", date: "edX", url: "https://courses.edx.org/certificates/e6f3033ddc0b454593b3f8c27d6d3b01" },
        { name: "Classical Vocal (Beginner)", date: "Music", url: "https://drive.google.com/file/d/18Rd47rJdA34tJ2_bKjhqcK5IhODckjms/view" },
      ],
    },
  ],
});
