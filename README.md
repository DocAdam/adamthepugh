# Adam Pugh portfolio

This repository contains the source for [adamthepugh.com](https://adamthepugh.com/). The portfolio shows public projects, enterprise documentation systems, work experience, selected writing, and a two-page general résumé.

The active site is in `site/`. The `archive/` directory contains preserved legacy material. It is visible in the public GitHub repository, but it is not built into the website. Do not use it as active site content.

## Site structure

The sitemap lists these 10 portfolio pages.

- [Home](https://adamthepugh.com/): Professional focus, featured work, working method, and contact links.
- [Work](https://adamthepugh.com/work/): The grouped index for products, publications, enterprise documentation systems, prototypes, and public GitHub activity.
- [Working Notes](https://adamthepugh.com/work/working-notes/): An independent publication with content audits, job roundups, project methods, and selected writing.
- [Good Doc Jobs](https://adamthepugh.com/work/good-doc-jobs/): A free jobs database with a public source, review, validation, and publication pipeline.
- [TeraCreators Help](https://adamthepugh.com/work/teracreators-help/): A published help system for five games.
- [Euler documentation prototype](https://adamthepugh.com/work/euler-documentation-prototype/): An independent working prototype for clearer MCP and product documentation.
- [Migrations and information architecture](https://adamthepugh.com/work/documentation-migrations/): A 101-wiki migration program that consolidated 1,157 source pages into 469 destination pages.
- [Analytics and reporting](https://adamthepugh.com/work/documentation-analytics/): A SharePoint tracking system, seven Tableau dashboards, and four dashboard examples for documentation work across more than 400 internal products.
- [Tooling and automation](https://adamthepugh.com/work/documentation-tooling/): Internal tools and tests for repeated documentation workflow problems.
- [Experience](https://adamthepugh.com/experience/): Role history, selected results, leadership scope, and Vinyl Junction work.

The build includes the independent Zoo proposal at the direct route `/zoo/`. The page uses `noindex` and stays outside main navigation and the sitemap.

The site has no public About page. Home contains the useful working-method content. `site/static/llms.txt` contains the longer professional profile and background information. Education information does not include a graduation year.

[Resume (PDF)](https://adamthepugh.com/adam-pugh-resume.pdf)

The noncanonical [`/jobs/`](https://adamthepugh.com/jobs/) short link records a GA4 redirect event and then opens the public Good Doc Jobs Google Sheet. The static page uses `noindex` and stays out of the sitemap. It is a tracked outbound link, not site navigation.

## Repository organization

```text
adamthepugh/
├── .github/workflows/        # GitHub Pages build and deployment
├── archive/                  # preserved legacy material; repository only
├── images/                   # legacy image sources; repository only
├── site/
│   ├── docs/                 # 10 active Markdown documents
│   ├── scripts/              # link, overview, route, sitemap, and Zoo content-sync checks
│   ├── src/                  # components, pages, generated proposal data, and styles
│   ├── static/               # résumé, images, short link, domain file, and crawl guidance
│   ├── docusaurus.config.js  # site and navigation configuration
│   ├── route-contract.cjs    # canonical routes and direct legacy redirects
│   ├── sidebars.js           # published Work grouping
│   ├── package-lock.json
│   └── package.json
├── AGENTS.md                 # repository working instructions
└── README.md
```

`work/` is an ignored local workspace for private planning and review artifacts. It is not part of the repository or deployment.

The `site/docs/` file names remain internal. Each active document has an explicit clean slug, so the public site does not expose the source folder structure.

## Local development and checks

Use Node.js 20 or later and npm. Run these commands from `site/`:

```sh
npm ci
npm run start
```

Run the tests and production build before a publication review:

```sh
npm test
npm run build
```

The checks enforce these rules:

- All internal links and anchors must resolve in the generated site.
- Site-navigation links between canonical pages must use the final canonical routes. The tracked Good Doc Jobs outbound link is the documented exception.
- A legacy route must redirect directly to its final canonical route. Redirect chains are not permitted.
- The Work index must contain every active Work page once, in sidebar order.
- The sitemap must contain the exact 10 portfolio URLs. It excludes legacy `/docs/` routes and `/zoo/`.
- The static Euler `.html` compatibility route must point directly to its final page.
- The static `/jobs/` page must use `noindex`, use the expected canonical URL and Sheet destination, contain no meta refresh, and stay out of the sitemap.

The build stops when one of these checks fails. The checks do not request external websites. Preview a successful production build with:

```sh
npm run serve
```

### Check keyboard and mobile access

- On Good Doc Jobs, open the mobile menu with Enter. Focus should move to **Close navigation bar**. Use Tab and Shift+Tab to move through each menu panel. Escape and the close button should return focus to the menu button.
- Use Space and Enter on a sidebar category. Check that its links appear and disappear and that the page stays in place. On mobile, check that **On this page** reports its expanded or collapsed state.
- In the light and dark themes, check that the footer links, current breadcrumb, and selected sidebar text have a contrast ratio of at least 4.5:1 against their backgrounds.
- At a viewport width of 320 CSS pixels, check that the ISTC player fits the page and is at least 200 pixels high. Use the keyboard to enter and leave the player.
- In the browser accessibility tree, check that the header home link reads **Adam Pugh** once. Each Featured work overview link should name its project. On the Zoo page, both rendered template previews should start with a level-three heading under **Reusable Documentation Templates**.

## Analytics and the Good Doc Jobs short link

The Docusaurus classic preset loads GA4 measurement ID `G-TVTVVNE6PR` on generated pages. The configuration enables IP anonymization.

`site/static/jobs/index.html` is copied directly to `site/build/jobs/index.html`, so it loads the Google tag without the Docusaurus preset. The page sends a `jobs_sheet_redirect` event with the available referrer and `utm_source`, `utm_medium`, and `utm_campaign` values. An event callback or a 500 ms fallback opens the public Google Sheet with `window.location.replace()`.

Reader-facing links to the Sheet use the absolute `https://adamthepugh.com/jobs/` URL. Although the first request is on the same domain, the link is treated as outbound because its destination is the external Google Sheet. These links open in a new tab, use `rel="noopener noreferrer"`, and show the external-link arrow. Overview and navigation links continue to use `/work/good-doc-jobs/`.

Do not add a meta-refresh redirect to this page. The rendered-link checker rejects external meta-refresh targets.

## Route maintenance

`site/route-contract.cjs` defines the 10 sitemap routes, the direct Zoo proposal route, the legacy route groups, and the Euler `.html` compatibility route. `site/docusaurus.config.js` gives the redirect groups to the official Docusaurus client-redirects plugin.

When a public route changes:

1. Set the final slug in the retained Markdown file.
2. Update navigation and content links to use that final route.
3. Add the old route to `site/route-contract.cjs` with the final route as its direct target.
4. Do not target another legacy route.
5. Run the tests and build.
6. Inspect `site/build/sitemap.xml` and the generated redirect file.

The sitemap excludes all `/docs/**` compatibility routes. The redirect files exist only for old links and bookmarks.

Canonical content must link directly to the final `/work/` routes for site navigation. Legacy `/docs/case-studies/` paths can appear only in the route contract, the static Euler compatibility file, redirect tests, and historical audit material. Related public projects must also use the final `/work/` URLs. Keep the legacy redirects after the known inbound links are updated because old bookmarks and untracked external links can still use them.

The tracked `https://adamthepugh.com/jobs/` outbound link is the only content-link exception. Use it only for links that open the public Good Doc Jobs Sheet. Do not use it for the Good Doc Jobs overview page or site navigation.

## Zoo proposal content reuse

The `/zoo/` page uses a generated snapshot from the completed source material in the separate `invisible-lint` repository. The page does not read a network service at runtime.

The source remains under `docs/case-studies/zoo/standards-discovery/` in `invisible-lint`. The sync step reads the approved manual pages, generated glossary pages, generated metadata reference, templates, guide architecture, documentation examples, page narrative, and source manifest. It writes `site/src/data/zoo-proposal.generated.json` and records a SHA-256 hash for each input.

With the two repositories in sibling directories, run this command from `site/`:

```sh
npm run sync:zoo
```

For another checkout location, set `ZOO_CASE_STUDY_ROOT` to the absolute `standards-discovery` directory before the command. Review the generated difference before publication. The generated snapshot does not replace the source files or change their ownership.

## Content and résumé maintenance

Keep factual claims tied to the supporting career records and project sources. Do not add personal history, portfolio claims, quotations, or credentials without source support.

The editable résumé authority is `generated/resume-base.md` in the separate Job Finder repository. The normal update flow is:

1. Update and validate the Job Finder Markdown source.
2. Export and review the DOCX.
3. Export a two-page, US Letter PDF.
4. Check both PDF pages and confirm that the PDF is tagged.
5. Replace `site/static/adam-pugh-resume.pdf`.
6. Confirm that the Markdown, DOCX, PDF, Experience page, and `llms.txt` agree.
7. Run the portfolio tests and build.

The navbar, Home, Experience, footer, and `llms.txt` link directly to the root PDF path. Use raw static-file links for this PDF so Docusaurus does not add a trailing slash or create a hashed asset URL.

Only the PDF is a public site asset. Any local DOCX source must remain untracked and must not enter a deployment artifact.

The files in `site/static/` are copied to the production root. Important files include:

- `llms.txt`: Professional profile, background, selected outcomes, canonical portfolio links, and the tracked Good Doc Jobs link.
- `robots.txt`: Crawl guidance and the sitemap location.
- `jobs/index.html`: Noindex Good Doc Jobs short link with GA4 redirect tracking and a standard fallback link.
- `.nojekyll`: Prevents GitHub Pages from processing the generated site with Jekyll.
- `CNAME`: Sets the GitHub Pages custom domain.
- `docs/case-studies/euler-documentation-prototype.html`: Static compatibility redirect to the final Euler page.
- `adam-pugh-resume.pdf`: Downloadable general résumé.
- `img/headshot.jpg`: Home portrait.
- `img/social-card.png`: 1200 by 630 social preview image.
- `img/logo.svg`: Site logo and favicon.
- `img/documentation-analytics/*.png`: Full-size 2022 Tableau dashboard examples used by the documentation analytics case study.
- `img/process/*.svg`: Responsive desktop and mobile process visuals used by the enterprise documentation case studies.
- `img/working-notes/*.png`: Optimized publication and project-reporting images used by the Working Notes and Good Doc Jobs case studies.

## Git and generated files

Commit the active source, tests, locked dependency files, route contract, public static files, and README when the changes are approved. Do not add these generated or local files:

- `site/build/`
- `site/node_modules/`
- `site/.docusaurus/`
- `site/.cache-loader/`
- temporary PDF exports
- files from the separate Job Finder repository
- local review and private working files in the ignored `work/` directory

Keep `archive/` unchanged unless an archive task has explicit approval. Preserve unrelated local changes.

## Deployment

The workflow in `.github/workflows/deploy-pages.yml` publishes the site to GitHub Pages after an approved push to `master` or a manual workflow run. It uses Node.js 22, installs the locked dependencies, runs the tests, builds the site, and publishes `site/build` only after the checks pass.

The older `npm run deploy` command writes to `gh-pages`. It is not the publication method for the current GitHub Actions setup. Keep `site/static/CNAME` as the domain record, and manage the custom domain in GitHub Pages settings.

No local implementation step commits, pushes, opens a pull request, or publishes the site unless that action has explicit approval.
