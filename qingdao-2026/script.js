(() => {
  const STORAGE_KEY = "qingdao-2026-checks-v1";
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 1800);
  }

  // Copy buttons
  document.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      showToast(`복사됨: ${text}`);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast(`복사됨: ${text}`);
    }
  });

  // Day filter
  const dayButtons = document.querySelectorAll("[data-day-filter]");
  const dayCards = document.querySelectorAll("[data-day]");

  dayButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-day-filter");
      dayButtons.forEach((b) => b.classList.toggle("active", b === btn));
      dayCards.forEach((card) => {
        const match = target === "all" || card.getAttribute("data-day") === target;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // AMap zone & search filter
  const zoneButtons = document.querySelectorAll("[data-zone-filter]");
  const amapRows = document.querySelectorAll("#amap-tbody tr");
  const searchInput = document.getElementById("amap-search");
  let activeZone = "all";

  function filterAmapRows() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    amapRows.forEach((row) => {
      const zone = row.getAttribute("data-zone");
      const text = row.textContent.toLowerCase();
      const zoneMatch = activeZone === "all" || zone === activeZone;
      const textMatch = !query || text.includes(query);
      row.classList.toggle("hidden", !(zoneMatch && textMatch));
    });
  }

  zoneButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeZone = btn.getAttribute("data-zone-filter");
      zoneButtons.forEach((b) => b.classList.toggle("active", b === btn));
      filterAmapRows();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterAmapRows);
  }

  // Persisted checkboxes
  function loadChecks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveChecks(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  const checkState = loadChecks();
  const checkboxes = document.querySelectorAll("input[type='checkbox'][data-check-id]");
  const prepProgress = document.getElementById("prep-progress");

  function updatePrepProgress() {
    if (!prepProgress) return;
    const prepBoxes = document.querySelectorAll("input[type='checkbox'][data-check-id^='prep-']");
    const done = Array.from(prepBoxes).filter((box) => box.checked).length;
    prepProgress.textContent = `${done} / ${prepBoxes.length} 완료`;
  }

  checkboxes.forEach((box) => {
    const id = box.getAttribute("data-check-id");
    const item = box.closest(".check-item");
    if (checkState[id]) {
      box.checked = true;
      if (item) item.classList.add("is-done");
    }

    box.addEventListener("change", () => {
      checkState[id] = box.checked;
      saveChecks(checkState);
      if (item) item.classList.toggle("is-done", box.checked);
      updatePrepProgress();
    });
  });

  updatePrepProgress();
})();

