const questionNumber = Number(new URLSearchParams(window.location.search).get("q"));
const experiment = window.experiments.find((item) => item.number === questionNumber);

if (!experiment || experiment.number === 1) {
  window.location.replace(experiment?.number === 1 ? "question-01/" : "./");
} else {
  const storageKey = `internet-programming-question-${experiment.number}`;
  const form = document.querySelector("#record-form");
  const list = document.querySelector("#record-list");
  const search = document.querySelector("#record-search");
  const empty = document.querySelector("#record-empty");
  const values = JSON.parse(localStorage.getItem(storageKey) || "[]");

  document.title = experiment.title;
  document.querySelector("#demo-title").textContent = `Question ${experiment.number}: ${experiment.title}`;
  document.querySelector("#demo-summary").textContent = experiment.summary;
  document.querySelector("#demo-roles").textContent = experiment.roles.join(" and ");
  document.querySelector("#record-title").textContent = `Add ${experiment.entity.toLowerCase()}`;
  document.querySelector("#demo-features").innerHTML = experiment.features
    .map((feature) => `<li>${escapeHtml(feature)}</li>`)
    .join("");

  form.innerHTML = experiment.fields.map(([name, label, type, options]) => {
    const fieldName = escapeHtml(name);
    const control = type === "textarea"
      ? `<textarea name="${fieldName}" required></textarea>`
      : type === "select"
        ? `<select name="${fieldName}" required>${options.map((option) => `<option>${escapeHtml(option)}</option>`).join("")}</select>`
        : `<input name="${fieldName}" type="${escapeHtml(type)}" ${type === "number" ? numberConstraints(name) : ""} required>`;
    return `<label>${escapeHtml(label)}${control}</label>`;
  }).join("") + '<button class="primary-button">Save record</button>';

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function numberConstraints(name) {
    if (experiment.number === 45 && name === "rating") return 'min="1" max="5" step="1"';
    return 'min="0" step="any"';
  }

  function calculateResult(record) {
    if (experiment.number === 43) {
      const units = Math.max(0, Number(record.units));
      const rates = record.connectionType === "Commercial"
        ? [2, 4.5, 6, 7]
        : [1, 2.5, 4, 6];
      const bandSizes = [100, 100, 300, Infinity];
      let remaining = units;
      let bill = 0;
      for (let index = 0; index < rates.length && remaining > 0; index += 1) {
        const inBand = Math.min(remaining, bandSizes[index]);
        bill += inBand * rates[index];
        remaining -= inBand;
      }
      const dueDate = new Date(`${record.dueDate}T00:00:00Z`);
      const today = new Date();
      const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
      const lateDays = Number.isNaN(dueDate.getTime())
        ? 0
        : Math.max(0, Math.floor((todayUtc - dueDate.getTime()) / 86400000));
      const fine = lateDays * 10;
      const balance = Math.max(0, bill + fine - Number(record.paid || 0));
      return `Bill Rs. ${bill.toFixed(2)} · fine Rs. ${fine.toFixed(2)} · balance Rs. ${balance.toFixed(2)}`;
    }

    if (experiment.number === 46) {
      const annualGross = Number(record.grossMonthly) * 12;
      const annualHra = Number(record.hraMonthly) * 12;
      const pension = Math.min(Number(record.pensionMonthly) * 12, 150000);
      const insurance = Number(record.insuranceMonthly) * 12;
      const taxable = Math.max(0, annualGross - annualHra - 50000 - pension - insurance);
      let tax = 0;
      if (taxable > 1000000) {
        tax = 112500 + (taxable - 1000000) * 0.3;
      } else if (taxable > 500000) {
        tax = 12500 + (taxable - 500000) * 0.2;
      } else if (taxable > 250000) {
        tax = (taxable - 250000) * 0.05;
      }
      return `Taxable income Rs. ${taxable.toFixed(2)} · estimated tax Rs. ${tax.toFixed(2)}`;
    }

    return "";
  }

  function renderRecords() {
    const query = search.value.trim().toLowerCase();
    const filtered = values.filter((record) =>
      Object.values(record).join(" ").toLowerCase().includes(query)
    );

    list.innerHTML = filtered.map((record) => `
      <article class="record">
        <div>
          ${experiment.fields.map(([name, label]) => `
            <p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(record[name])}</p>
          `).join("")}
          ${record.result ? `<p><strong>Result:</strong> ${escapeHtml(record.result)}</p>` : ""}
        </div>
        <button class="delete-button" type="button" data-id="${record.id}">Delete</button>
      </article>
    `).join("");
    empty.hidden = filtered.length > 0;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const record = Object.fromEntries(new FormData(form));
    record.result = calculateResult(record);
    values.unshift({ ...record, id: crypto.randomUUID() });
    localStorage.setItem(storageKey, JSON.stringify(values));
    form.reset();
    renderRecords();
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (!button) return;
    const index = values.findIndex((record) => record.id === button.dataset.id);
    if (index === -1) return;
    values.splice(index, 1);
    localStorage.setItem(storageKey, JSON.stringify(values));
    renderRecords();
  });

  search.addEventListener("input", renderRecords);
  renderRecords();
}
