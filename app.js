(function () {
  const searchInput = document.getElementById("searchInput");
  const jumpSelect = document.getElementById("jumpSelect");
  const resultCount = document.getElementById("resultCount");
  const expandAllBtn = document.getElementById("expandAllBtn");
  const collapseAllBtn = document.getElementById("collapseAllBtn");
  const yearNow = document.getElementById("yearNow");

  yearNow.textContent = new Date().getFullYear();

  const cats = Array.from(document.querySelectorAll(".cat"));
  const books = Array.from(document.querySelectorAll(".book"));

  // Fill jump select
  cats.forEach((cat, idx) => {
    const title = cat.querySelector(".cat__title")?.textContent?.trim() || `Розділ ${idx + 1}`;
    const opt = document.createElement("option");
    opt.value = idx.toString();
    opt.textContent = title;
    jumpSelect.appendChild(opt);
  });

  jumpSelect.addEventListener("change", () => {
    const i = parseInt(jumpSelect.value, 10);
    if (Number.isNaN(i)) return;
    const el = cats[i];
    el.open = true;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Expand / collapse
  expandAllBtn.addEventListener("click", () => cats.forEach(c => (c.open = true)));
  collapseAllBtn.addEventListener("click", () => cats.forEach(c => (c.open = false)));

  // Count per category
  function updateCounts() {
    let totalVisible = 0;

    cats.forEach((cat) => {
      const inCat = Array.from(cat.querySelectorAll(".book"));
      const visible = inCat.filter(b => b.style.display !== "none").length;
      const countEl = cat.querySelector("[data-count]");
      if (countEl) countEl.textContent = visible.toString();

      totalVisible += visible;
    });

    resultCount.textContent = `Книг: ${totalVisible}`;
  }

  // Search filter
  function normalise(s) {
    return (s || "")
      .toString()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function applySearch(qRaw) {
    const q = normalise(qRaw);

    books.forEach((b) => {
      const hay = normalise([
        b.dataset.title,
        b.dataset.author,
        b.dataset.year,
        b.dataset.tags,
        b.querySelector(".card__desc")?.textContent
      ].join(" | "));

      const show = q.length === 0 || hay.includes(q);
      b.style.display = show ? "" : "none";
    });

    updateCounts();
  }

  searchInput.addEventListener("input", (e) => applySearch(e.target.value));

  // Initial counts
  updateCounts();
})();
