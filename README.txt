THE MDAKI JOURNAL - EXPANSION PACKAGE
Prepared: 30 December 2026

IMPORTANT: YOUR EXISTING index.html IS PRESERVED.
The index.html in this package is the original file from the Phase 1 ZIP, copied without intentional edits. The new features are added through separate pages and assets. Before deploying, compare its file hash with your own original if you want an additional integrity check.

FILES
- index.html: Existing portfolio, preserved.
- blog.html: Expanded public journal homepage with research notes, quick facts and exploration links.
- article.html: Individual research-note page, populated from the local data file.
- discover.html: Did-you-know facts, farm case studies, South African/UNIVEN context and a knowledge quiz.
- knowledge.html: Searchable glossary and curated source library.
- infographics.html: Three original SVG educational diagrams.
- admin.html: Existing Phase 1 dashboard preview, not yet connected to a secure backend.
- assets/css/journal.css: Shared styling for new pages.
- assets/js/journal-data.js: Curated content, fact bank, glossary and source directory.
- assets/js/journal.js, article.js, discover.js, knowledge.js: Page interactions.
- assets/images/: Original SVG diagrams created for this project.

LOCAL PREVIEW
1. Extract the ZIP into a folder.
2. Keep the folder structure intact.
3. Open index.html or blog.html in Chrome. For the most reliable local preview, use a simple local web server because browser security rules can restrict some JavaScript features when opening file:// URLs.
4. The main portfolio links to blog.html. New pages link to each other.

GITHUB DEPLOYMENT
Upload the extracted files/folders into the root of the existing GitHub Pages repository, preserving the existing repository structure. Do not upload the ZIP itself. The index.html in this package is a copy of the original Phase 1 index. If you have since made further changes to your live portfolio, keep your newest index.html and upload only the new/updated supporting files and assets.

RESEARCH INTEGRITY
The research notes are student-led educational summaries of linked sources, not original experimental research, not peer-reviewed articles authored by the site owner, and not official University of Venda publications. Follow the direct links and cite original authors in formal academic work. Check the original paper's methods, population, limitations and publication details. The UNIVEN information is linked as institutional context, not as an endorsement.

CURRENT LIMITATIONS
- No database or secure owner authentication is connected yet.
- Admin dashboard remains a visual preview; do not enter passwords.
- Comments, reactions, newsletter subscriptions, analytics and publishing are not yet live.
- Content is starter content and should be reviewed/updated before public launch.
- Images are original vector diagrams, not photographs of actual animals, labs or farms.

NEXT DEVELOPMENT PHASE
Connect Supabase Auth, database, Storage and Row Level Security; then enable owner-only article publishing and moderated visitor interaction. Test access rules before launch.


PHASE 2 RESEARCH DESK
- research.html presents evidence summaries and an explicit Mdaki interpretation for each study.
- Numerical findings are attributed to the original papers. The interpretation is the editor’s evidence-based analysis, not a claim of personal laboratory experimentation.
- Do not describe literature synthesis as original experimental data. Any future original study needs its own methods, permissions/ethics where applicable, dataset, analysis and limitations.
- Keep the complete assets folder and its subfolders when uploading. Pages depend on assets/css/journal.css and assets/js/*.js. Uploading only an HTML file can make it appear unstyled or leave dynamic sections empty.
- The research.html page is linked from the journal navigation.


SECURITY HARDENING (30 DEC 2026)
- Added CSP meta policies, a hosting _headers file, security.txt, robots.txt and security-policy.html.
- Removed admin.html from the deployable package because the old dashboard was only a mock-up, not a secure login. Delete any previously deployed admin.html.
- Read SECURITY-SETUP.md before uploading. _headers is supported by Cloudflare Pages/Netlify, not directly by GitHub Pages.
- Security controls reduce risk; they do not make a public website unhackable or uncopyable.
