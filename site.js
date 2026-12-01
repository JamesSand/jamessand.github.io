// Language switch: every page opens in English. The 中文 button switches only the page being viewed;
// ?lang=zh opens a page in Chinese.
(function () {
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-set-lang]");
  const titleEn = document.title;
  const titleZh = document.body.dataset.titleZh || titleEn;

  try {
    // Older versions remembered the choice (forever, then per tab), which made later pages open in Chinese.
    localStorage.removeItem("lang");
    sessionStorage.removeItem("lang");
  } catch (error) {
    // Storage can be blocked; nothing to clean up then.
  }

  function setLang(lang) {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? titleZh : titleEn;
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.setLang));
  });

  const requested = new URLSearchParams(window.location.search).get("lang");
  setLang(requested === "zh" ? "zh" : "en");
})();

// Page outline: built from the section headings, highlights the section being read.
(function () {
  const list = document.querySelector(".page-toc-list");
  const toc = document.querySelector(".page-toc");
  if (!list || !toc) return;

  const headings = document.querySelectorAll(toc.dataset.headingSelector || "main h2");
  if (headings.length < 2) {
    toc.style.display = "none";
    return;
  }

  const links = new Map();
  headings.forEach((heading) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + heading.id;
    link.innerHTML = heading.innerHTML;
    item.appendChild(link);
    list.appendChild(item);
    links.set(heading, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove("is-active"));
        links.get(entry.target).classList.add("is-active");
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );
  headings.forEach((heading) => observer.observe(heading));
})();
