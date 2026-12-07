# 🌱 Wortgarten – Grow Your German Vocabulary!

Welcome to **Wortgarten**, a little garden for growing your German vocabulary! 🌷

Learn, explore, review, and build your German vocabulary at your own pace with an interactive and illustrated learning experience.

<p align="center">

### 🌐 [Open Wortgarten – Start Learning!](https://iranfromiran.github.io/wortgarten/)

</p>

---

## 🌸 What can you do with Wortgarten?

- 📚 **Explore German vocabulary** – Discover words and their meanings.
- 🖼️ **Learn visually** – Enjoy illustrations that make vocabulary more memorable.
- 🔍 **Search and discover** – Find the words you are looking for.
- ✏️ **Personalize your learning** – Save meanings and make your own edits.
- 🧠 **Build your vocabulary** – Study and review words at your own pace.
- 🔊 **Listen to pronunciation** – Use your device's available speech voices.
- 💾 **Keep your progress** – Your learning progress, saved meanings, edits, and preferences are stored in your browser.

## 💾 Important: How to save your learning progress

Wortgarten does not require an account or sign-in. Your progress is saved automatically in your browser.

However, there is something important you should know:

**Your progress is stored locally in your browser, not in an online account.** This means it does not automatically transfer between different browsers, devices, or website addresses.

### How to keep your progress safe

1. 🌱 Open Wortgarten and use it normally. Your changes are saved automatically.
2. 📥 Periodically use **Download progress backup** to save a backup file to your device.
3. 🔄 If you switch devices, browsers, or move from a local version to the online version, open Wortgarten in the new location and select **Import a progress backup**.
4. 🌷 Choose your previously downloaded backup file to restore your progress.

**A little reminder:** Back up your progress regularly, especially before clearing browser data or switching to another browser or device!

Your backup file stays on your device. It is not uploaded to a server.

---

## 🌻 A note for developers

Wortgarten is a self-contained vocabulary learning application delivered as a single HTML file. Its vocabulary datasets, illustrations, and corpus documentation are embedded in the application.

### 🛠️ Running locally

You can simply open `index.html` in a modern browser.

Alternatively, start a local web server:

```bash
python -m http.server 8000
```

Then visit:

`http://localhost:8000`

### ⚙️ Technology and architecture

- No application server or database.
- No user accounts or sign-in.
- No analytics or runtime vocabulary API.
- Browser `localStorage` for saving learning progress and preferences.
- Browser speech synthesis for pronunciation.
- Embedded vocabulary data, illustrations, and source documentation.

### 🚀 Automatic validation and deployment (CI/CD)

The GitHub Actions workflow in `.github/workflows/ci-cd.yml` handles validation and deployment:

- Pull requests to `main` run validation without deploying.
- Pushes to `main` trigger validation followed by deployment to GitHub Pages.
- Manual workflow execution is available through the GitHub Actions tab.
- Deployment only takes place after successful validation.

Validation checks the HTML document structure, embedded JSON datasets, and application JavaScript syntax using Node.js.

### 🏷️ Releasing versions

To publish a new version after merging changes into `main`:

```bash
git checkout main
git pull
git tag -a v1.0.0 -m "Wortgarten v1.0.0"
git push origin v1.0.0
```

The `.github/workflows/release.yml` workflow validates the tagged version and creates a GitHub Release with automatically generated release notes.

The regular `main` workflow handles website deployment; creating a tag does not replace that deployment.

---

## 🤖 A note about AI

AI tools were used to assist with generating and developing parts of the application's code, functionality, and workflow.

The project is an ongoing learning and development effort. Suggestions, corrections, and ideas for improvement are always welcome!

If you notice a bug, have an idea for a new feature, or simply want to share your thoughts, feel free to leave a comment or open a GitHub Issue. 💌

---

## 📖 Data sources and acknowledgements

Wortgarten brings together vocabulary, dictionary material, illustrations, and other learning resources from different sources.

Please refer to the in-app **About / Sources** section and `THIRD_PARTY_NOTICES.md` for detailed attributions and licensing information.

Some important notices:

- **IDS Mannheim DeReWo:** Frequency-derived data under CC BY-NC 3.0. Commercial use requires separate permission.
- **German Wiktionary / Kaikki.org:** Dictionary material under CC BY-SA 4.0 / GFDL where applicable.
- **Twemoji:** Artwork under CC BY 4.0.
- Some vocabulary entries, translations, and examples are original or machine-assisted.

The individual components may have different licences. Please check the relevant source documentation before redistributing or reusing any content, particularly for commercial purposes.

**Please retain the embedded source documents, licence headers, and in-app attribution when redistributing the application.**

---

## 📁 Project structure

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

---

<p align="center">

🌷 **Happy learning, and let your German vocabulary bloom!** 🌷

</p>