// Theme toggle (initial theme is applied by the inline script in <head>)
const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current =
      document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", next);

    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      // Storage unavailable (private mode); theme still applies for this page view.
    }
  });
}

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

// Media lightbox
const lightbox = document.createElement("div");
lightbox.className = "media-lightbox";
lightbox.innerHTML = `
  <div class="media-lightbox-content" role="dialog" aria-modal="true" aria-label="Expanded media view">
    <button class="media-lightbox-close" type="button" aria-label="Close expanded media">&times;</button>
    <div class="media-lightbox-stage"></div>
  </div>
`;
document.body.appendChild(lightbox);

const lightboxStage = lightbox.querySelector(".media-lightbox-stage");
const lightboxClose = lightbox.querySelector(".media-lightbox-close");

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightboxStage.innerHTML = "";
}

function openLightbox(node) {
  lightboxStage.innerHTML = "";

  const clone = node.cloneNode(true);
  clone.removeAttribute("loading");

  if (clone.tagName === "VIDEO") {
    clone.setAttribute("controls", "");
    clone.setAttribute("autoplay", "");
    clone.setAttribute("playsinline", "");
  }

  lightboxStage.appendChild(clone);

  lightbox.classList.add("is-open");
}

document.addEventListener("click", (event) => {
  const media = event.target.closest(".zoomable-media");

  if (media) {
    openLightbox(media);
    return;
  }

  if (event.target === lightbox || event.target === lightboxClose) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});
