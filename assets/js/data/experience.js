// ─────────────────────────────────────────────────────────────────────────────
// experience.js — Experience page (experience.html). Awards are in education.js.
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Experience page ───────────────────────────────────────────────────────
  // The `work` entries form one alternating vertical timeline (newest first), under the
  // heading `workTitle`. Each entry's `section` is shown as a small label on its card.
  workTitle: "Teaching & Research Experience",
  work: [
    {
      section: "Graduate Teaching & Research Assistantships",
      org: "University of Guelph",
      place: "Guelph, Ontario, Canada",
      role: "Graduate Research and Teaching Assistant, School of Computer Science, College of Computational, Mathematical, and Physical Sciences ",
      period: "Sep 2025 – Present",
      logo: "assets/img/logos/uofG.webp",
      // Each course: { code, name, note, points: [2–3 bullets] }. kind: "project" changes the count label.
      terms: [
        { term: "Winter 2027", courses: [
          { name: "The Analysis and Design of Computer Algorithms", note: "Theory & Lab", code: "CIS*3490"},
        ] },
        { term: "Fall 2026", courses: [
          { code: "CIS*3150", name: "Theory of Computation", note: "", points: [
            "Running labs and office hours, and grading assignments and exams",
            "Covers finite automata, regular expressions, context-free grammars, pushdown automata, NP problems, etc.",
            "Guiding students through Turing machines, decidability and the limits of computation",
          ] },
        ] },
        { term: "Summer 2026", kind: "project", courses: [
          { name: "Elderly Fall Project (Research)", points: [
            "Additional research on the 'Elderly Fall Detection' project under the supervision of Dr. Edward R. Sykes",
            "Analyzing movement data, building and evaluating machine-learning models for reliable & interpretable fall prediction",
          ] },
        ] },
        { term: "Winter 2026", courses: [
          { code: "CIS*3110", name: "Operating Systems", points: [
            "Running labs and office hours, and grading assignments and exams",
            "Covers processes, threads, CPU scheduling, synchronization and deadlocks",
            "Helping students with memory management, file systems and multithreading concepts",
          ] },
        ] },
        { term: "Fall 2025", courses: [
          { code: "CIS*3530", name: "Database Systems and Concepts", points: [
            "Supporting students in labs and office hours, and grading assignments",
            "Covers the relational model, ER design, SQL, normalization and transactions",
          ] },
          { code: "CIS*2750", name: "Software Systems Development", points: [
            "Supporting students in labs and office hours, and grading assignments",
            "Covers large-scale C programming, libraries, parsers and multi-language software (C, Python, SQL, web)",
            "Guiding students through software design, debugging, testing and teamwork practices",
          ] },
        ] },
      ],
    },
    {
      section: "Teaching Experiences",
      org: "Sylhet International University (SIU)",
      place: "Shamimabad Rd, Sylhet 3100, Bangladesh",
      role: "Lecturer (Full-Time), Department of Computer Science and Engineering",
      period: "May 2024 – Present (On Study-Leave)",
      logo: "assets/img/logos/siu.webp",
      terms: [
        { term: "Spring 2025", courses: [
          { name: "Computer Fundamentals", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered number systems, computer hardware and software, operating basics and introductory programming",
          ] },
          { name: "Digital Logic Design", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered Boolean algebra, logic gates, K-map minimization, combinational and sequential circuits",
          ] },
          { name: "Web Engineering", note: "Theory & Lab", points: [
            "Taught theory and lab sections, and supervised student web projects",
            "Covered HTML, CSS, JavaScript, server-side programming, databases and web application design",
          ] },
          { name: "Machine Learning", note: "Theory & Lab", points: [
            "Taught theory and lab sections, and guided hands-on projects in Python",
            "Covered regression, classification, clustering, model evaluation and feature engineering",
          ] },
          { name: "Artificial Intelligence & Expert Systems", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered search algorithms, knowledge representation, reasoning, and rule-based expert systems",
          ] },
        ] },
        { term: "Fall 2024", courses: [
          { name: "Operating Systems", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered processes, threads, scheduling, synchronization, deadlocks, memory and file management",
          ] },
          { name: "Technical Report Writing and Presentation", points: [
            "Taught academic and technical writing, and evaluated student reports and presentations",
            "Covered report structure, referencing, research ethics and presentation skills",
          ] },
          { name: "Digital Logic Design", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered Boolean algebra, logic gates, K-map minimization, combinational and sequential circuits",
          ] },
          { name: "Data Structures", note: "Theory & Lab", points: [
            "Taught theory and lab sections, and guided programming assignments",
            "Covered arrays, linked lists, stacks, queues, trees, graphs, sorting and searching",
          ] },
        ] },
        { term: "Spring 2024", courses: [
          { name: "Machine Learning", note: "Theory & Lab", points: [
            "Taught theory and lab sections, and guided hands-on projects in Python",
            "Covered regression, classification, clustering, model evaluation and feature engineering",
          ] },
          { name: "Microprocessors and Microcontroller", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered microprocessor architecture, assembly language, interfacing and microcontroller programming",
          ] },
          { name: "Digital Logic Design", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered Boolean algebra, logic gates, K-map minimization, combinational and sequential circuits",
          ] },
        ] },
      ],
    },
    {
      section: "Teaching Experiences",
      org: "Green University of Bangladesh (GUB)",
      place: "Purbachal American City, Kanchon 1460, Narayanganj, Dhaka, Bangladesh",
      role: "Lecturer (Full-Time), Department of Computer Science and Engineering",
      period: "Feb 2024 – Apr 2024",
      logo: "assets/img/logos/gub.webp",
      terms: [
        { term: "Spring 2024 (Regular)", courses: [
          { name: "Artificial Intelligence", note: "Lab", points: [
            "Conducted lab sessions and assessed student lab work",
            "Covered search algorithms, game playing and basic machine-learning implementations in Python",
          ] },
          { name: "Software Engineering", points: [
            "Taught the course and assessed student projects and exams",
            "Covered software process models, requirements, design, UML, testing and project management",
          ] },
          { name: "Compiler Design", note: "Theory & Lab", points: [
            "Taught theory and lab sections, prepared materials and assessed students",
            "Covered lexical analysis, parsing, syntax-directed translation, intermediate code and optimization",
          ] },
          { name: "Structured Programming", note: "Theory & Lab", points: [
            "Taught theory and lab sections, and guided programming assignments in C",
            "Covered control structures, functions, arrays, pointers, structures and file handling",
          ] },
        ] },
      ],
    },
  ],

  // Each group becomes a section on the Experience page
  experienceGroups: [
    {
      title: "Additional Research & Mentorship Experiences",
      items: [
        { org: "Center for Multidisciplinary Research and Development (CeMRD)", place: "Hybrid, Bangladesh", role: "Full-time Research Assistant", period: "Jan 2022 – Present", logo: "assets/img/logos/cemrd.webp",
          points: ["Fostering collaboration and leveraging diverse expertise through innovative research", "Positively impacting society & contribute to the global scientific community"] },
        { org: "CSE Society, Sylhet International University (SIU)", place: "Sylhet, Bangladesh", role: "Mentor (Full-Time Advisor)", period: "Jul 2024 – Present", logo: "assets/img/logos/cse-society.webp",
          points: ["Guiding programming contests, technical workshops, coding competitions, and industry interactions", "Providing professional & personal support to students"] },
      ],
    },
    {
      title: "Co & Extra-Curricular Experiences",
      items: [
        { org: "HSTU Machine Learning Enthusiasts", place: "HSTU, Bangladesh", role: "Mentor", period: "Oct 2023 – Present", logo: "assets/img/logos/hstu-mle.webp",
          points: ["Efficiently sharing practical knowledge with the new researcher", "Actively engaging in thesis and project work related to ML"] },
        { org: "Programmers’ Arena", place: "HSTU, Bangladesh", role: "General Member", period: "Jan 2018 – Present", logo: "assets/img/logos/programmers-arena.webp",
          points: ["Dedicated to fostering a collaborative environment for CSE students", "A student-led platform to share knowledge and ideas"] },
        { org: "HSTU Model United Nations Association", place: "Hybrid, Bangladesh", role: "Multiple Positions", period: "Aug 2018 – Mar 2021", logo: "assets/img/logos/hstumuna.webp",
          roles: [
            { role: "Director of Finance And Accounting", period: "Feb 2019 – Mar 2021", points: ["Oversaw budgeting, financial planning, and reporting, ensuring efficient resource allocation", "Provided strategic insights to support the organization’s long-term goals and mission"] },
            { role: "Director of Delegate Affairs", period: "May 2019 – Aug 2019 (Seasonal)", points: ["Served as the Director of Delegate Affairs during the HSTU International Model United Nations (IMUN)", "Ensured the successful registration, coordination and participation of the delegates"] },
            { role: "Associate Member", period: "Aug 2018 – Jan 2019", points: ["General Member of Hajee Mohammad Danesh Science and Technology University Model United Nations Association"] },
          ] },
      ],
    },
    {
      title: "Voluntary Work & Advocacy Experiences",
      items: [
        { org: "Generation Equality Forum", place: "UN Entity for Gender Equality and the Empowerment of Women (UN Women)", role: "National Gender Youth Activist, Bangladesh", period: "Dec 2020 – Jan 2023", logo: "assets/img/logos/un-women.webp",
          points: ["Engaging in Women’s Empowerment & raising awareness", "Participating in the UN Women’s Generation Equality Campaign & strategic discussions"] },
        { org: "Green University of Bangladesh", place: "Regular Spring Semester 2024", role: "Course Coordinator", period: "Feb 2024 – Apr 2024", logo: "assets/img/logos/gub.webp",
          points: ["Planning and coordination of teaching materials and assessment arrangements", "Maintaining academic quality and integrity of courses"] },
      ],
    },
  ],
});
