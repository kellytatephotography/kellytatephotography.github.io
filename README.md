# Photography portfolio — GitHub Pages

A responsive, minimalist editorial photography portfolio. Add image files to `images/`; the gallery reads that folder from the public GitHub repository and builds the page automatically.

## 1. Upload the files

Upload the contents of this package to the **root** of your GitHub Pages repository. Keep the `images` folder. It contains a `.gitkeep` placeholder so GitHub retains the empty folder.

Your repository should look like:

```text
your-repository/
├── index.html
├── styles.css
├── script.js
├── config.js
├── README.md
└── images/
    └── .gitkeep
```

## 2. Configure your name and email

Open `config.js` and edit these values:

```js
githubOwner: "your-github-username",
githubRepo: "your-repository-name",
contactEmail: "you@example.com",
photographerName: "Your Name",
```

The owner and repository are usually detected automatically on standard `username.github.io` project sites. Setting them explicitly is recommended, and is required for custom domains or nonstandard hosting paths.

## 3. Add photographs

Upload JPG, JPEG, PNG, WebP, GIF, or AVIF images into the `images/` folder. Commit the changes.

The site automatically:
- Finds supported image files in `images/`.
- Sorts filenames naturally (for example, `photo-2` before `photo-10`).
- Uses each filename as its caption, with hyphens and underscores converted to spaces.
- Creates the gallery and full-screen image viewer.

**Tip:** Name files in the order you want them displayed, such as `01-coastal-light.jpg`, `02-still-life.jpg`, `03-portrait.jpg`. Use web-sized images (roughly 2000–3000 px on the long edge) to keep the site quick to load.

## 4. Enable GitHub Pages

In your repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` (or your default branch) and `/ (root)`, then Save. Wait for GitHub Pages to publish the site.

## 5. Personalize the About section

Edit the sample biography directly in `index.html`. Search for `[Your Name]` and replace the sample paragraphs with your own introduction.

You can also change the large homepage heading and the small text beneath it in `index.html`.

## Notes

- The repository must be **public** for the no-login GitHub Contents API approach used here.
- The page fetches the image list from GitHub when it loads. Newly committed images appear automatically after GitHub's API/CDN updates.
- The gallery does not recursively scan subfolders. Put portfolio images directly in `images/`.
- This package does not upload files through the webpage itself; you add images to the repository using GitHub's web interface or Git.
- No build step, framework, database, or paid hosting is required.
