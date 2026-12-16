// ─────────────────────────────────────────────────────────────────────────────
// contact.js — Contact page (contact.html)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Contact page (Additionals & Contact) ──────────────────────────────────
  hobbies: [
    { name: "Traveling Adventures", image: "assets/img/traveling.webp" },
    { name: "Singing", image: "assets/img/singing.webp" },
    { name: "Photography", image: "assets/img/photography.webp" },
  ],
  department: { name: "Department of Computer Science and Engineering, Sylhet International University (SIU)", url: "https://siu.edu.bd/department/computer-science-and-engineering", image: "assets/img/gallery/cse-siu.webp" },
  gallery: [
    // { caption: "Conducting Lab Class", image: "assets/img/gallery/lab-class.webp" },
    // { caption: "With the Honorable Vice-Chancellor of SIU", image: "assets/img/gallery/vc.webp" },
    { caption: "Attending an IEEE Conference in 2024", image: "assets/img/gallery/icaeee.webp" },
    { caption: "Arranged A Workshop on Competitive Programming", image: "assets/img/gallery/cp-workshop.webp" },
    { caption: "HSTU Machine Learning Enthusiasts", image: "assets/img/gallery/hstu-mle.webp" },
    // { caption: "At Sylhet International University (SIU)", image: "assets/img/gallery/at-siu.webp" },
    // { caption: "CSE Society, Sylhet International University", image: "assets/img/gallery/cse-society2.webp" },
    // { caption: "During HSTUIMUN 2019", image: "assets/img/gallery/hstuimun-2019.webp" },
    // { caption: "At Clash of Diplomats Season - 10", image: "assets/img/gallery/cod10-1.webp" },
    // { caption: "HSTUMUNA Photo Session", image: "assets/img/gallery/muna-photo.webp" },
    // { caption: "Director of Finance & Accounts", image: "assets/img/gallery/director-finance.webp" },
    // { caption: "At Clash of Diplomats Season - 10", image: "assets/img/gallery/cod10-2.webp" },
    // { caption: "Best Delegate Award (Clash of Diplomats, 2020, HSTU Model United Nations Association)", image: "assets/img/gallery/best-del.webp" },
    { caption: "Outstanding Delegate Award (BUFTIMUN, 2020, BGMEA University of Fashion & Technology Model UN Association (BUFTMUNA))", image: "assets/img/gallery/buft.webp" },
    // { caption: "Special Mention Award (BUGMUN, 2020, BRAC University Model United Nations)", image: "assets/img/gallery/bug.webp" },
    { caption: "Special Mention Award (LUIMUN, 2019, Leading University Model United Nations)", image: "assets/img/gallery/lu.webp" },
    // { caption: "Director of Delegate Affairs (HSTUIMUN, 2019, HSTU Model United Nations Association)", image: "assets/img/gallery/imun.webp" },
    { caption: "HSTU Head of Delegation at LUIMUN'19", image: "assets/img/gallery/lu-pro.webp" },
  ],
  contactMessage: "Have a question, a collaboration idea, or just want to say hello? Send me a message — I try to reply within 24 hours.",

  // Contact form delivery.
  //  • Leave formEndpoint empty: "Send" opens the visitor's email app with the
  //    message already filled in, addressed to formRecipient.
  //  • To receive messages directly without the email app, create a free form at
  //    https://formspree.io, then paste its endpoint here,
  //    e.g. "https://formspree.io/f/abcdwxyz".
  formRecipient: "priyanka.roy1202@gmail.com",
  formEndpoint: "",
  mapEmbed: "https://www.google.com/maps?q=University+of+Guelph,+50+Stone+Rd+E,+Guelph,+ON&output=embed",
  address: "School of Computer Science, University of Guelph, 50 Stone Rd E, Guelph, ON N1G 2W1, Canada",
  mapTitle: "University of Guelph",
});
