// ─────────────────────────────────────────────────────────────────────────────
// blog.js — Blog page (blog.html)
// Part of the site content, split by page. Every page loads all of these files
// (in assets/js/data/), so you can edit any of them without touching the others.
// Images: put files in assets/img/ (see assets/img/README.md for exact names).
// ─────────────────────────────────────────────────────────────────────────────

Object.assign(SITE, {
  // ── Blog page ─────────────────────────────────────────────────────────────
  // Each post: { title, summary (2–3 lines), image (optional, e.g. "assets/img/my-post.webp"),
  //              url (link to the post), date (optional) }
  // Posts without an image show a placeholder box. Replace these placeholders with real posts.
  blog: [
    { title: "Blog Title (To be updated...)", summary: "Description To be updated...", image: "", url: "#" },
    { title: "Blog Title (To be updated...)", summary: "Description To be updated...", image: "", url: "#" },
  ],

  // Smaller cards shown below the big ones under "More Posts": { title, desc (one line), url }
  // Leave url as "" to show a card without the link icon. Replace these placeholders.
  blogMore: [
    { title: "Blog Title (To be updated...)", desc: "A one-line description", url: "#" },
    { title: "Blog Title (To be updated...)", desc: "A one-line description", url: "#" },
    { title: "Blog Title (To be updated...)", desc: "A one-line description", url: "#" },
    { title: "Blog Title (To be updated...)", desc: "A one-line description", url: "#" },
    { title: "Blog Title (To be updated...)", desc: "A one-line description", url: "#" },
  ],
});
