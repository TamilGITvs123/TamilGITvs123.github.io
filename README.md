# Tamilselvan G — Portfolio Website

A **Clean Minimalist Light** developer portfolio built with pure **HTML, CSS, and JavaScript**, where **100% of the content is controlled by a single `data.json` file**.

---

## Folder Structure

```text
Portfolio/
├── data.json                         <-- Edit ONLY this file to update all text, skills, projects & links
├── index.html                        <-- Page structure
├── styles.css                        <-- Clean Minimalist Light styling
├── script.js                         <-- Dynamic JSON loader & UI interactions
├── assets/
│   └── Tamilselvan_G_Resume.pdf      <-- Replace with your real PDF resume
├── start-preview.bat                 <-- Double-click to preview locally on http://localhost:8080
└── server.ps1                        <-- Lightweight built-in PowerShell preview server
```

---

## How to Update Your Details (`data.json`)

Open `data.json` in Notepad, VS Code, or Antigravity and edit any section:

1. **`meta`**: Change `pageTitle`, `description`, or `accentColor` (e.g., `"#2563eb"` for royal blue, `"#0f766e"` for teal, `"#4f46e5"` for indigo).
2. **`profile`**: Update your `name`, `role`, `headline`, `shortBio`, `location`, `email`, `phone`, `socials` (GitHub, LinkedIn, Email), and `stats`.
3. **`about`**: Edit bio `paragraphs` and sidebar `quickFacts`.
4. **`skills`**: Add or remove categories and `.NET` / backend / cloud skill tags.
5. **`projects`**: Add your real projects. Leave `"liveUrl": ""` or `"repoUrl": ""` empty if you want to hide a button on a card.
6. **`experience` & `education`**: Update companies, roles, dates, and bullet points.
7. **`certifications`**: Update certifications and awards (optional `credentialUrl` adds a verify link).
8. **Resume PDF**: Replace `assets/Tamilselvan_G_Resume.pdf` with your actual resume (or change `"resumeUrl"` in `data.json`).

> **JSON Tip:** Keep double quotes `" "` around keys and text values, and avoid trailing commas after the last item in a list `{ ... }` or `[ ... ]`.

---

## How to Preview Locally on Your PC

- **Recommended:** Double-click **`start-preview.bat`**. It starts a local server at `http://localhost:8080/` and opens your browser automatically. Whenever you save `data.json`, just refresh the browser!
- **Alternative:** If you open `index.html` directly (`file://`), click **Load data.json** in the top bar to test changes without running the local server.

---

## Free Hosting & Free Domain on GitHub Pages (No Git Install Needed!)

You get a free permanent `https://<your-github-username>.github.io` domain with free SSL:

1. **Sign in / Sign up** at [https://github.com](https://github.com).
2. Click the **`+`** icon (top-right) -> **New repository**.
3. Name the repository **exactly**:
   ```text
   <your-github-username>.github.io
   ```
   *(For example, if your GitHub username is `tamilselvan-g`, name it `tamilselvan-g.github.io`.)*
4. Select **Public**, then click **Create repository**.
5. On the next screen, click **uploading an existing file** (or **Add file -> Upload files**).
6. Open your `Portfolio` folder and drag-and-drop:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `data.json`
   - `assets` folder (containing your resume PDF)
7. Scroll down and click **Commit changes**.
8. Go to repository **Settings** -> **Pages** (left sidebar):
   - Under **Build and deployment -> Source**, select **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
9. Wait ~60 seconds, then visit **`https://<your-github-username>.github.io`** — your live portfolio is online!

### Updating Later in 10 Seconds
Once hosted on GitHub, you can even edit `data.json` directly inside GitHub's browser editor (click `data.json` -> pencil icon -> edit -> **Commit changes**), and your website updates automatically!

### Bonus: Want a Custom Free Developer Domain (`tamilselvan.is-a.dev`)?
After your GitHub Pages site is live, developers can also claim a free `.is-a.dev` subdomain at [https://is-a.dev](https://is-a.dev) and point it to `<your-github-username>.github.io`.
