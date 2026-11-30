
(() => {
  const lightbox = document.querySelector(".kkn-lightbox");
  if (!lightbox) return;
  const triggers = [...document.querySelectorAll(".lightbox-trigger")];
  const image = lightbox.querySelector("figure img");
  const caption = lightbox.querySelector("figcaption");
  let current = 0;
  let previousFocus = null;

  const show = (index) => {
    current = (index + triggers.length) % triggers.length;
    const trigger = triggers[current];
    const img = trigger.querySelector("img");
    image.src = trigger.dataset.full || img?.src || "";
    image.alt = img?.alt || "Foto dokumentasi KKN";
    caption.textContent = trigger.dataset.caption || img?.alt || "";
  };
  const open = (index) => {
    previousFocus = document.activeElement;
    show(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  };
  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    image.src = "";
    previousFocus?.focus();
  };
  triggers.forEach((trigger, index) => trigger.addEventListener("click", () => open(index)));
  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
