(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const gallery = document.getElementById("gallery");
  const count = document.getElementById("image-count");
  const dialog = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCount = document.getElementById("lightbox-count");
  const supported = /\.(jpe?g|png|webp|gif|avif)$/i;
  let photos = [];
  let active = 0;

  const cleanName = (filename) =>
    filename
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  function repositoryDetails() {
    let owner = config.githubOwner;
    let repo = config.githubRepo;
    if (!owner || !repo) {
      const host = location.hostname;
      const pathParts = location.pathname.split("/").filter(Boolean);
      if (host.endsWith(".github.io")) {
        owner = host.replace(".github.io", "");
        repo = pathParts.length ? pathParts[0] : `${owner}.github.io`;
      }
    }
    return owner && repo ? { owner, repo } : null;
  }

  function showMessage(message) {
    gallery.innerHTML = "";
    const p = document.createElement("p");
    p.className = "gallery-message";
    p.textContent = message;
    gallery.appendChild(p);
  }

  function renderGallery() {
    gallery.innerHTML = "";
    count.textContent = `${String(photos.length).padStart(2, "0")} PHOTOGRAPHS`;
    photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-item";
      const img = document.createElement("img");
      img.src = photo.url;
      img.alt = photo.caption;
      img.loading = index < 2 ? "eager" : "lazy";
      img.decoding = "async";
      const caption = document.createElement("figcaption");
      const title = document.createElement("span");
      title.textContent = photo.caption;
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      caption.append(title, number);
      figure.append(img, caption);
      figure.addEventListener("click", () => openPhoto(index));
      gallery.appendChild(figure);
    });
  }

  function openPhoto(index) {
    active = (index + photos.length) % photos.length;
    const photo = photos[active];
    lightboxImage.src = photo.url;
    lightboxImage.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightboxCount.textContent = `${String(active + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    if (!dialog.open) dialog.showModal();
  }
  function movePhoto(direction) {
    openPhoto(active + direction);
  }

  document
    .querySelector(".lightbox-close")
    .addEventListener("click", () => dialog.close());
  document
    .querySelector(".lightbox-prev")
    .addEventListener("click", () => movePhoto(-1));
  document
    .querySelector(".lightbox-next")
    .addEventListener("click", () => movePhoto(1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") movePhoto(-1);
    if (event.key === "ArrowRight") movePhoto(1);
  });

  async function loadPhotos() {
    const repo = repositoryDetails();
    if (!repo) {
      count.textContent = "SETUP REQUIRED";
      showMessage(
        "Add your GitHub username and repository name to config.js, then publish the site. See README.md for the two-minute setup.",
      );
      return;
    }
    const folder = (config.imageFolder || "images").replace(/^\/|\/$/g, "");
    const api = `https://api.github.com/repos/${encodeURIComponent(repo.owner)}/${encodeURIComponent(repo.repo)}/contents/${folder}`;
    try {
      const response = await fetch(api, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok)
        throw new Error(
          response.status === 404
            ? "The image folder or repository could not be found."
            : `GitHub returned ${response.status}.`,
        );
      const entries = await response.json();
      photos = entries
        .filter((item) => item.type === "file" && supported.test(item.name))
        .sort((a, b) =>
          a.name.localeCompare(b.name, undefined, {
            numeric: true,
            sensitivity: "base",
          }),
        )
        .map((item) => ({
          url: item.download_url,
          caption: cleanName(item.name),
        }));
      if (!photos.length) {
        count.textContent = "0 PHOTOGRAPHS";
        showMessage(
          `No photographs found yet. Add JPG, PNG, WebP, GIF, or AVIF files to the "${folder}" folder in your repository.`,
        );
        return;
      }
      renderGallery();
    } catch (error) {
      count.textContent = "UNABLE TO LOAD";
      showMessage(
        `${error.message} Check that the repository is public and that the "${folder}" folder exists. You can also check the browser console for details.`,
      );
    }
  }

  document.title = config.pageTitle || document.title;
  document.querySelector(".wordmark").innerHTML =
    `${escapeHTML(config.photographerName || "YOUR NAME")}<span> / PHOTOGRAPHY</span>`;
  document.querySelector(".site-footer").firstElementChild.textContent =
    `© ${new Date().getFullYear()} ${config.photographerName || "Kelly Tate Photography"}`;
  document.getElementById("year").textContent = new Date().getFullYear();
  const email = config.contactEmail || "";
  const contact = document.getElementById("contact-link");
  if (email && email !== "hello@example.com") contact.href = `mailto:${email}`;
  else contact.href = "mailto:hello@example.com";
  function escapeHTML(value) {
    return String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  }
  loadPhotos();
})();
