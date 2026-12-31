const experimentList = document.querySelector("#experiment-list");
const searchInput = document.querySelector("#experiment-search");
const emptyState = document.querySelector("#empty-state");

function renderExperiments(searchText = "") {
  const query = searchText.trim().toLowerCase();
  const matches = window.experiments.filter((experiment) =>
    `${experiment.number} ${experiment.title} ${experiment.summary}`.toLowerCase().includes(query)
  );

  experimentList.innerHTML = matches.map((experiment) => {
    const dedicatedQuestion = experiment.number <= 6;
    const href = dedicatedQuestion
      ? `question-${String(experiment.number).padStart(2, "0")}/`
      : `demo.html?q=${experiment.number}`;
    const numberLabel = experiment.sourceNumber === String(experiment.number)
      ? `Question ${experiment.number}`
      : `Experiment ${experiment.number} · PDF label ${experiment.sourceNumber}`;

    return `
      <a class="experiment-card" href="${href}">
        <span class="experiment-number">${numberLabel}</span>
        <h3>${experiment.title}</h3>
        <p>${experiment.summary}</p>
      </a>
    `;
  }).join("");

  emptyState.hidden = matches.length > 0;
}

searchInput.addEventListener("input", () => renderExperiments(searchInput.value));
renderExperiments();
