# Kedir Kemal Hajisheko: portfolio

Personal portfolio for an MSc student in Geospatial Technologies (University of Münster). It is a static site built with Vite, React and TypeScript, deployed to GitHub Pages.

Expected URL: https://kedir-kemal.github.io/ePortfolio/

## Tech stack

Vite, React 19, TypeScript, Tailwind CSS v4, lucide-react, react-router-dom (`HashRouter`, so a refresh never 404s on GitHub Pages). Fonts (Inter, Space Grotesk) are self-hosted through `@fontsource`. There are no runtime CDN dependencies.

## Local development

```bash
npm install
npm test           # test the interactive project calculations
npm run dev        # http://localhost:5173
npm run build      # type check + production build into dist/
npm run preview    # serve dist/ (use VITE_BASE=/ePortfolio/ npm run preview to mimic Pages)
```

Environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `VITE_BASE` | Path the site is served from. `/` locally, `/ePortfolio/` on the project site. The deploy workflow sets it from the repository name. |
| `VITE_SITE_URL` | Absolute site URL (ends with `/`) used in Open Graph and canonical tags. Also set by the workflow. |
| `VITE_FORMSPREE_ID` | Formspree form ID for the contact form. Optional. |

## Editing content

All text lives in `src/content/`:

- `site.ts`: name, role line, intro, email, GitHub and LinkedIn URLs, navigation, optional profile photo.
- `about.ts`, `education.ts` (degrees and experience), `skills.ts`, `research.ts`.
- `projects/`: one file per project.

The public site hides unavailable project links, empty research-output sections and unconfirmed skills. Keep unpublished results and private project files off the public repository.

**Skills:** each skill has a `verified` flag. Only `verified: true` skills show by default. Set the flag once you are sure you can stand behind a skill. Unverified skills are not rendered publicly.

**Profile photo:** copy an image into `public/`, then set `photo: 'your-file.jpg'` in `src/content/site.ts`. Until then the hero shows a generated field-parcel illustration.

## Adding a project

1. Copy an existing project file to a new file and fill in the fields. Sections on the project page only render when they have content.
2. Import it in `src/content/projects/index.ts` and add it to the `projects` array.
3. Use `results: { status: 'Pending' }` for ongoing research. Only publish verified results when approved for release.
4. Set `thumbnail` with an image in `public/projects/`, a descriptive alt string, visual kind and credit/source. Provide images only if you own them or have publication permission; the project image credits distinguish actual project outputs from AI-generated conceptual illustrations. The interactive IoU and RUSLE examples use illustrative inputs.

## Replacing the CV

Put your PDF at `public/cv/cv.pdf` and rebuild. The site checks that the file really is a PDF (by content type), so the Vite dev server's habit of answering missing files with `index.html` does not fool it. Without the PDF, the hero links visitors to Contact and the CV section offers an email request instead.

## Configuring the contact form

GitHub Pages is static, so a form cannot send email by itself. The form uses [Formspree](https://formspree.io):

1. Create a form at formspree.io and copy its ID (the part after `/f/`).
2. In the GitHub repository go to Settings, Secrets and variables, Actions, Variables, and add a variable named `VITE_FORMSPREE_ID`. For local use, put the same value in `.env.local`.
3. Redeploy.

Without an ID, the button changes to "Open in my email app" and uses a `mailto:` link to `kedir.hajisheko@gmail.com`. Fields are validated, errors are announced, and there are success and error states.

## Deploying

1. In the repository go to Settings, Pages, and set **Source** to **GitHub Actions**.
2. Merge an approved pull request into `main` (or push to `main`). `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
3. Check the Actions tab for a green run. The site appears at the URL above.

The workflow computes the base path from the repository name, so it also works for a user site (`username.github.io`).

## Archive

The previous unfinished template is kept at `archive/old-index.html`. Its content (including invented claims) is not used anywhere in the new site.
