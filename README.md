# Wortgarten

A self-contained German vocabulary learning app. The application is delivered as one HTML file with its vocabulary, illustrations, and corpus documentation embedded in it.

## Live website

After enabling GitHub Pages and the first successful deployment, the site will be available at:

`https://YOUR-GITHUB-USERNAME.github.io/wortgarten/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Run locally

You can open `index.html` directly in a modern browser. For a local web-server preview, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Automatic validation and deployment

The workflow in `.github/workflows/ci-cd.yml` provides the CI/CD pipeline:

- Pull requests to `main` run validation but do not deploy.
- Pushes to `main` run validation and then deploy to GitHub Pages.
- `workflow_dispatch` allows a manual run from the GitHub Actions tab.
- Deployment runs only after validation succeeds.

Validation checks the HTML document shell, parses the embedded JSON datasets, and checks the application JavaScript syntax with Node.js.

### One-time GitHub Pages setup

1. Create a **public** repository named `wortgarten` (GitHub Free supports Pages for public repositories).
2. Upload the contents of this project to the repository root, preserving the `.github` and `scripts` folders.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Push to `main` or run the workflow manually from **Actions**.
6. When the deployment job succeeds, open the URL shown in the `github-pages` environment or Pages settings.

Do not choose "Deploy from a branch"; this project uses the GitHub Actions publishing source.

## Releasing versions

Use Semantic Versioning:

- `v1.0.0` — first public release
- `v1.1.0` — backward-compatible feature addition
- `v1.1.1` — backward-compatible bug fix
- `v2.0.0` — breaking change

To publish a version after its changes have been merged into `main`:

```bash
git checkout main
git pull
git tag -a v1.0.0 -m "Wortgarten v1.0.0"
git push origin v1.0.0
```

The `release.yml` workflow validates the tagged version and creates a GitHub Release with automatically generated release notes. The normal `main` workflow deploys the website; tagging a commit does not replace that deployment.

## Important app behaviour

- The app has no application server, database, sign-in, analytics, or runtime vocabulary API.
- Study progress, saved meanings, edits, and preferences are stored in the browser's `localStorage`.
- Local storage is specific to the browser and website origin. It does **not** synchronize between devices or browsers.
- Before moving from a local HTML preview or another host to GitHub Pages, use the app's **Download progress backup** option. After opening the deployed site, use **Import a progress backup**. The app does not upload the backup anywhere.
- Browser speech synthesis uses the voices available on the visitor's device; some device voices may require an internet connection.

## Data and third-party notices

The in-app **About / Sources** section and embedded documentation are part of the application and must be retained when redistributing it.

The app describes several different content sources and terms, including:

- IDS Mannheim DeReWo frequency-derived data: **CC BY-NC 3.0**. The app embeds the original documentation and licence header. Keep those documents and attribution with redistributed frequency-derived data. Commercial use is not permitted under that licence without separate permission.
- German Wiktionary / Kaikki.org-derived dictionary material: **CC BY-SA 4.0 / GFDL where applicable**, as described in the in-app source notes.
- Twemoji artwork: **CC BY 4.0**, as described in the in-app source notes.
- Some entries, translations, and examples are original or machine-assisted, as documented in the app.

These notices do not mean every part of the application has one common licence. Review the upstream source repository's licence and the in-app attribution before redistributing or reusing individual datasets/assets, especially for commercial purposes. Do not remove the embedded source documents, licence header, or in-app source credits.

## Project structure

```text
wortgarten/
├── index.html
├── README.md
├── CHANGELOG.md
├── THIRD_PARTY_NOTICES.md
├── .nojekyll
├── scripts/
│   └── validate.mjs
└── .github/
    └── workflows/
        ├── ci-cd.yml
        └── release.yml
```
