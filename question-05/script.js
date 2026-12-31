const flightKey = "cloudline-bookings";
const scheduleKey = "cloudline-flights";
const defaultFlights = [
  { id: "cl-101", airline: "Cloudline Air", number: "CL 101", from: "Chennai", to: "Mumbai", depart: "07:10", arrive: "09:15", seats: 5, fares: { Economy: 5400, Business: 14200 } },
  { id: "cl-208", airline: "Cloudline Air", number: "CL 208", from: "Chennai", to: "Mumbai", depart: "13:40", arrive: "15:50", seats: 5, fares: { Economy: 6200, Business: 15800 } },
  { id: "sk-411", airline: "Skyward", number: "SW 411", from: "Bengaluru", to: "Delhi", depart: "09:20", arrive: "12:15", seats: 5, fares: { Economy: 7100, Business: 18600 } },
  { id: "sk-522", airline: "Skyward", number: "SW 522", from: "Mumbai", to: "Bengaluru", depart: "18:05", arrive: "19:45", seats: 5, fares: { Economy: 4900, Business: 12800 } },
  { id: "cl-606", airline: "Cloudline Air", number: "CL 606", from: "Delhi", to: "Chennai", depart: "16:30", arrive: "19:25", seats: 5, fares: { Economy: 6800, Business: 17400 } }
];
const savedFlights = localStorage.getItem(scheduleKey);
let flights = savedFlights === null ? defaultFlights : JSON.parse(savedFlights);
const stored = localStorage.getItem(flightKey);
let bookings = stored === null ? [] : JSON.parse(stored);
let selectedFlightId = "";
const search = document.querySelector("#search-form");
const dialog = document.querySelector("#booking-dialog");
function save() {
  localStorage.setItem(flightKey, JSON.stringify(bookings));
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
function seatsLeft(flight, date, cabin) {
  return flight.seats - bookings.filter((booking) =>
    booking.flightId === flight.id && booking.date === date && booking.cabin === cabin && booking.status === "Confirmed"
  ).length;
}
function money(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-IN")}`;
}
function renderFlights() {
  const { from, to, date, cabin } = Object.fromEntries(new FormData(search));
  const matches = flights.filter((flight) => flight.from === from && flight.to === to && seatsLeft(flight, date, cabin) > 0);
  document.querySelector("#flight-list").innerHTML = matches.map((flight) =>
    `<article class="trip-card"><div><h3>${escapeHtml(flight.airline)} · ${escapeHtml(flight.number)}</h3><div class="trip-meta"><span>${escapeHtml(flight.depart)} → ${escapeHtml(flight.arrive)}</span><span>${seatsLeft(flight, date, cabin)} seats available</span><span>${escapeHtml(cabin)}</span></div></div><div><strong>${money(flight.fares[cabin])}</strong><p>${escapeHtml(date)} · per traveler</p><button class="primary-button" type="button" data-book-flight="${flight.id}">Select flight</button></div></article>`
  ).join("");
  document.querySelector("#flight-empty").hidden = matches.length > 0;
}
function renderBookings() {
  const active = bookings.filter((booking) => booking.status === "Confirmed");
  document.querySelector("#flight-bookings").innerHTML = active.map((booking) =>
    `<article class="ticket-card"><div><h3>${escapeHtml(booking.from)} → ${escapeHtml(booking.to)}</h3><p>${escapeHtml(booking.airline)} ${escapeHtml(booking.flightNumber)} · ${escapeHtml(booking.date)} · ${escapeHtml(booking.cabin)}</p><p>${escapeHtml(booking.passenger)} · ${escapeHtml(booking.seat)} seat · Ref ${escapeHtml(booking.reference)}</p></div><div><button class="primary-button small-button" type="button" data-print="${escapeHtml(booking.id)}">Print ticket</button> <button class="delete-button" type="button" data-cancel-flight="${escapeHtml(booking.id)}">Cancel</button></div></article>`
  ).join("");
  document.querySelector("#flight-empty-bookings").hidden = active.length > 0;
}
search.elements.date.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
search.elements.date.min = search.elements.date.value;
search.addEventListener("submit", (event) => {
  event.preventDefault();
  if (search.elements.from.value === search.elements.to.value) {
    notify("Choose different origin and destination cities.");
    return;
  }
  renderFlights();
});
document.querySelector("#flight-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-book-flight]");
  if (!button) return;
  selectedFlightId = button.dataset.bookFlight;
  const flight = flights.find((item) => item.id === selectedFlightId);
  document.querySelector("#selected-flight").textContent = `${flight.airline} ${flight.number} · ${flight.from} to ${flight.to} · ${search.elements.date.value} · ${search.elements.cabin.value}`;
  dialog.showModal();
});
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const flight = flights.find((item) => item.id === selectedFlightId);
  if (!flight || seatsLeft(flight, search.elements.date.value, search.elements.cabin.value) < 1) {
    notify("This flight just sold out. Please search again.");
    dialog.close();
    renderFlights();
    return;
  }
  const booking = {
    id: crypto.randomUUID(), reference: `CL${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    flightId: flight.id, airline: flight.airline, flightNumber: flight.number, from: flight.from,
    to: flight.to, date: search.elements.date.value, cabin: search.elements.cabin.value,
    passenger: String(data.get("name")).trim(), email: String(data.get("email")).trim(),
    seat: String(data.get("seat")), status: "Confirmed"
  };
  bookings.unshift(booking);
  save();
  dialog.close();
  event.currentTarget.reset();
  renderFlights();
  renderBookings();
  notify(`Reservation confirmed · ${booking.reference}.`);
});
document.querySelector("#flight-bookings").addEventListener("click", (event) => {
  const printButton = event.target.closest("[data-print]");
  if (printButton) {
    window.print();
    return;
  }
  const cancelButton = event.target.closest("[data-cancel-flight]");
  if (!cancelButton) return;
  const booking = bookings.find((item) => item.id === cancelButton.dataset.cancelFlight);
  if (!booking || booking.status !== "Confirmed") return;
  booking.status = "Cancelled";
  save();
  renderFlights();
  renderBookings();
  notify("Reservation cancelled. Refunds are not processed in this demo.");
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
  if (flights.some((flight) => flight.number.toLowerCase() === number.toLowerCase())) {
    notify("That flight number already exists.");
    return;
  }
  flights.push({
    id: crypto.randomUUID(), airline: String(data.get("airline")).trim(), number,
    from: String(data.get("from")), to: String(data.get("to")),
    depart: String(data.get("depart")), arrive: String(data.get("arrive")),
    seats: Number(data.get("seats")),
    fares: { Economy: Number(data.get("economy")), Business: Number(data.get("business")) }
  });
  localStorage.setItem(scheduleKey, JSON.stringify(flights));
  event.currentTarget.reset();
  renderFlights();
  notify("Flight schedule added.");
});
document.querySelector("[data-close]").addEventListener("click", () => dialog.close());
renderFlights();
renderBookings();
