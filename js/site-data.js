/*
  site-data.js
  ------------------------------------------------------------
  The ONLY file you edit when you publish something new.

  Rules:
  - Every entry sits between { } and needs a comma after its closing }.
  - Dates are written YYYY-MM-DD (site.js turns them into "14 Nov 2026").
  - URLs start with / and must match the file name exactly.
    House rule: every folder and file name is lowercase-with-hyphens.
  - Order doesn't matter: site.js sorts posts newest first.
    Adding new entries at the top keeps the file easy to read.
*/

const POSTS = [
  {
    title: "The Luddites: A Tragedy of Misunderstanding",
    url: "/writing/the-luddites.html",
    date: "2026-11-14",
    category: "Thinkpiece",                      // Thinkpiece, Delivery or Learning log
    standfirst: "A protest that shook the world became the go-to name for those we consider behind the times."
  },

    {
  title: "The unknown unknowns of AI",
  url: "/writing/ai-unknown-unknowns.html",
  date: "2026-11-27",
  category: "Thinkpiece",
  standfirst: "What happens when we automate the work that teaches us what we don’t know?"
}
];




const PROJECTS = [
  {
    title: "Classic RTS - Red Alert 1 in browser",
    url: "/projects/classic-rts.html",
    tags: "WebAssembly · AI delivery",
    summary: "Making Red Alert 1 playable on browser"
  },
  {
    title: "Automated Job Search",
    url: "/projects/automated-job-search.html",
    tags: "n8n · AI workflows",
    summary: "Automating my job search using AI."
  },
  {
    title: "Records Automation",
    url: "/projects/records-automation.html",
    tags: "Apps Script · Google Sheets · Claude",
    summary: "Keeping up to date records with minimal manual intervention"
  },


  /* Pi-hole wasn't in your menu, so it's switched off here.
     When the page fixes are done, delete the slash-star line above
     this entry and the star-slash line below it.
  {
    title: "Pi-hole Network-Wide Ad Blocker",
    url: "/projects/pi-hole.html",
    tags: "Raspberry Pi · Networking",           // TODO: check these tags
    summary: "TODO: one line on what it is and why it matters."
  },
  */
];
