const reservationKey = "railway-reservations";
const trainKey = "railway-trains";
const defaultTrains = [
  { id: "12657", number: "12657", name: "Chennai Mail", from: "Chennai", to: "Bengaluru", departure: "22:00", arrival: "06:15", fare: { "Sleeper": 420, "AC 3 Tier": 980, "AC 2 Tier": 1420 }, seats: 6 },
  { id: "12608", number: "12608", name: "Coimbatore Express", from: "Chennai", to: "Coimbatore", departure: "14:30", arrival: "22:10", fare: { "Sleeper": 360, "AC 3 Tier": 850, "AC 2 Tier": 1240 }, seats: 6 },
  { id: "20642", number: "20642", name: "Bengaluru Intercity", from: "Bengaluru", to: "Chennai", departure: "06:00", arrival: "12:45", fare: { "Sleeper": 390, "AC 3 Tier": 920, "AC 2 Tier": 1350 }, seats: 6 },
  { id: "12636", number: "12636", name: "Vaigai Express", from: "Chennai", to: "Madurai", departure: "13:50", arrival: "22:20", fare: { "Sleeper": 340, "AC 3 Tier": 790, "AC 2 Tier": 1170 }, seats: 6 }
];
const savedTrains = localStorage.getItem(trainKey);
let trains = savedTrains === null ? defaultTrains : JSON.parse(savedTrains);
function readReservations() {
  const saved = localStorage.getItem(reservationKey);
  return saved === null ? [] : JSON.parse(saved);
}
let reservations = readReservations();
let selectedTrainId = "";
const searchForm = document.querySelector("#search-form");
const dialog = document.querySelector("#booking-dialog");
function saveReservations() {
  localStorage.setItem(reservationKey, JSON.stringify(reservations));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function notify(text) {
  const message = document.querySelector("#message");
  message.textContent = text;
  message.hidden = false;
  setTimeout(() => { message.hidden = true; }, 3200);
}
function trainStatus(train, date, travelClass) {
  const count = reservations.filter((item) => item.trainId === train.id && item.date === date
    && item.travelClass === travelClass && item.status !== "Cancelled").length;
  return count >= train.seats ? "Waiting list" : count >= train.seats - 2 ? "RAC" : "Available";
}
function renderTrains() {
  const { from, to, date, class: travelClass } = Object.fromEntries(new FormData(searchForm));
  const matches = trains.filter((train) => train.from === from && train.to === to);
  document.querySelector("#train-list").innerHTML = matches.map((train) => {
    const status = trainStatus(train, date, travelClass);
    return `<article class="trip-card"><div><h3>${escapeHtml(train.name)}</h3><div class="trip-meta"><span>${escapeHtml(train.number)}</span><span>${escapeHtml(train.departure)} → ${escapeHtml(train.arrival)}</span><span>${status}</span></div></div><div><strong>Rs. ${train.fare[travelClass]}</strong><p>${escapeHtml(travelClass)} · ${escapeHtml(date)}</p><button class="primary-button" type="button" data-reserve="${train.id}">Book ticket</button></div></article>`;
  }).join("");
  document.querySelector("#train-empty").hidden = matches.length > 0;
}
function renderReservations() {
  const active = reservations.filter((item) => item.status !== "Cancelled");
  document.querySelector("#reservation-list").innerHTML = active.map((item) =>
    `<article class="ticket-card"><div><h3>${escapeHtml(item.from)} → ${escapeHtml(item.to)}</h3><p>${escapeHtml(item.trainName)} · ${escapeHtml(item.date)} · ${escapeHtml(item.travelClass)}</p><p>${escapeHtml(item.passenger)} · PNR <strong>${escapeHtml(item.pnr)}</strong> · ${escapeHtml(item.status)}</p></div><button class="delete-button" type="button" data-cancel="${escapeHtml(item.id)}">Cancel ticket</button></article>`
  ).join("");
  document.querySelector("#reservation-empty").hidden = active.length > 0;
}
function createPnr() {
  return `TR${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
searchForm.elements.date.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
searchForm.elements.date.min = searchForm.elements.date.value;
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (searchForm.elements.from.value === searchForm.elements.to.value) {
    notify("Origin and destination must be different.");
    return;
  }
  renderTrains();
});
document.querySelector("#train-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-reserve]");
  if (!button) return;
  selectedTrainId = button.dataset.reserve;
  const train = trains.find((item) => item.id === selectedTrainId);
  document.querySelector("#selected-train").textContent = `${train.name} · ${train.from} to ${train.to} · ${searchForm.elements.date.value} · ${searchForm.elements.class.value}`;
  dialog.showModal();
});
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const train = trains.find((item) => item.id === selectedTrainId);
  if (!train) {
    notify("Choose a train before booking.");
    return;
  }
  const travelClass = searchForm.elements.class.value;
  const status = trainStatus(train, searchForm.elements.date.value, travelClass) === "Waiting list"
    ? "Waiting list"
    : "Confirmed";
  const reservation = {
    id: crypto.randomUUID(), pnr: createPnr(), trainId: train.id, trainNumber: train.number,
    trainName: train.name, from: train.from, to: train.to, date: searchForm.elements.date.value,
    travelClass, passenger: String(data.get("name")).trim(), age: Number(data.get("age")),
    email: String(data.get("email")).trim(), status
  };
  reservations.unshift(reservation);
  saveReservations();
  dialog.close();
  event.currentTarget.reset();
  renderTrains();
  renderReservations();
  notify(`Reservation saved. PNR ${reservation.pnr} · ${status}.`);
});
document.querySelector("#pnr-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const pnr = new FormData(event.currentTarget).get("pnr").toString().trim().toUpperCase();
  const reservation = reservations.find((item) => item.pnr === pnr);
  const result = document.querySelector("#pnr-result");
  result.hidden = false;
  result.textContent = reservation
    ? `PNR ${reservation.pnr}: ${reservation.status} · ${reservation.trainName} · ${reservation.date}`
    : "No reservation found for that PNR.";
});
document.querySelector("#reservation-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cancel]");
  if (!button) return;
  const reservation = reservations.find((item) => item.id === button.dataset.cancel);
  if (!reservation || reservation.status === "Cancelled") return;
  reservation.status = "Cancelled";
  saveReservations();
  renderTrains();
  renderReservations();
  notify("Ticket cancellation recorded. Refunds are simulated in this demo.");
});
document.querySelector("#admin-toggle").addEventListener("click", (event) => {
  const adminForm = document.querySelector("#admin-form");
  adminForm.hidden = !adminForm.hidden;
  event.currentTarget.textContent = adminForm.hidden ? "Show admin form" : "Hide admin form";
});
document.querySelector("#admin-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const number = String(data.get("number")).trim();
  if (String(data.get("from")) === String(data.get("to"))) {
    notify("Origin and destination must be different.");
    return;
  }
  if (trains.some((train) => train.number === number)) {
    notify("That train number already exists.");
    return;
  }
  trains.push({
    id: number, number, name: String(data.get("name")).trim(),
    from: String(data.get("from")), to: String(data.get("to")),
    departure: String(data.get("departure")), arrival: String(data.get("arrival")),
    seats: Number(data.get("seats")),
    fare: { "Sleeper": Number(data.get("sleeper")), "AC 3 Tier": Number(data.get("ac3")), "AC 2 Tier": Number(data.get("ac2")) }
  });
  localStorage.setItem(trainKey, JSON.stringify(trains));
  event.currentTarget.reset();
  renderTrains();
  notify("Train schedule added.");
});
document.querySelector("[data-close]").addEventListener("click", () => dialog.close());
renderTrains();
renderReservations();
