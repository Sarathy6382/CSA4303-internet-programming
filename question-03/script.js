const busKey = "wayfarer-buses";
const ticketKey = "wayfarer-tickets";
const defaultBuses = [
  { id: "ch-blr-1", operator: "Southern Star", from: "Chennai", to: "Bengaluru", departure: "21:30", arrival: "05:45", fare: 850, seats: 12, category: "AC sleeper" },
  { id: "ch-blr-2", operator: "Green Miles", from: "Chennai", to: "Bengaluru", departure: "22:15", arrival: "06:30", fare: 690, seats: 12, category: "Volvo coach" },
  { id: "co-mdu-1", operator: "Hillline Express", from: "Coimbatore", to: "Madurai", departure: "08:00", arrival: "11:30", fare: 420, seats: 12, category: "Seater coach" },
  { id: "blr-ch-1", operator: "Southern Star", from: "Bengaluru", to: "Chennai", departure: "22:00", arrival: "06:15", fare: 880, seats: 12, category: "AC sleeper" }
];

function read(key, fallback) {
  const value = localStorage.getItem(key);
  return value === null ? fallback : JSON.parse(value);
}
let buses = read(busKey, defaultBuses);
let tickets = read(ticketKey, []);
let selectedBusId = "";
const form = document.querySelector("#search-form");
const dialog = document.querySelector("#booking-dialog");

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function showMessage(text) {
  const message = document.querySelector("#message");
  message.textContent = text;
  message.hidden = false;
  setTimeout(() => { message.hidden = true; }, 3000);
}
function travelDate() {
  return form.elements.date.value;
}
function availableSeats(bus, date) {
  const used = new Set(tickets
    .filter((ticket) => ticket.busId === bus.id && ticket.date === date && ticket.status === "Confirmed")
    .flatMap((ticket) => ticket.seats || [ticket.seat]));
  return { used, remaining: bus.seats - used.size };
}
function renderBuses() {
  const from = form.elements.from.value;
  const to = form.elements.to.value;
  const date = travelDate();
  const passengerCount = Number(form.elements.passengers.value);
  const matches = buses.filter((bus) => bus.from.toLowerCase() === from.toLowerCase()
    && bus.to.toLowerCase() === to.toLowerCase()
    && availableSeats(bus, date).remaining >= passengerCount);
  document.querySelector("#bus-list").innerHTML = matches.map((bus) => {
    const seats = availableSeats(bus, date).remaining;
    return `<article class="trip-card">
      <div><h3>${escapeHtml(bus.operator)}</h3><div class="trip-meta"><span>${escapeHtml(bus.category || "Coach")}</span><span>${escapeHtml(bus.departure)} → ${escapeHtml(bus.arrival)}</span><span>${seats} seats left</span></div></div>
      <div><strong>Rs. ${Number(bus.fare).toLocaleString("en-IN")}</strong><p>per passenger · ${escapeHtml(date)}</p><button class="primary-button" type="button" data-book="${escapeHtml(bus.id)}">Choose bus</button></div>
    </article>`;
  }).join("");
  document.querySelector("#bus-empty").hidden = matches.length > 0;
}
function renderTickets() {
  const active = tickets.filter((ticket) => ticket.status === "Confirmed");
  document.querySelector("#ticket-list").innerHTML = active.map((ticket) =>
    `<article class="ticket-card"><div><h3>${escapeHtml(ticket.from)} → ${escapeHtml(ticket.to)}</h3><p>${escapeHtml(ticket.operator)} · ${escapeHtml(ticket.date)} · Seats ${escapeHtml((ticket.seats || [ticket.seat]).join(", "))}</p><p>${escapeHtml(ticket.name)} · PNR ${escapeHtml(ticket.pnr)}</p></div><button class="delete-button" type="button" data-cancel="${escapeHtml(ticket.id)}">Cancel ticket</button></article>`
  ).join("");
  document.querySelector("#tickets-empty").hidden = active.length > 0;
}
function openBooking(busId) {
  const bus = buses.find((item) => item.id === busId);
  if (!bus) return;
  selectedBusId = busId;
  const { used } = availableSeats(bus, travelDate());
  document.querySelector("#selected-bus").textContent = `${bus.operator} · ${bus.from} to ${bus.to} · ${travelDate()}`;
  document.querySelector("#booking-form").elements.seat.innerHTML = Array.from({ length: bus.seats }, (_, index) => index + 1)
    .filter((seat) => !used.has(String(seat)))
    .map((seat) => `<option value="${seat}">Seat ${seat}</option>`).join("");
  document.querySelector("#booking-form").elements.passengers.value = form.elements.passengers.value;
  dialog.showModal();
}

form.elements.date.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
form.elements.date.min = form.elements.date.value;
form.elements.from.addEventListener("change", renderBuses);
form.elements.to.addEventListener("change", renderBuses);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (form.elements.from.value === form.elements.to.value) {
    showMessage("Choose two different cities.");
    return;
  }
  renderBuses();
});
document.querySelector("#bus-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-book]");
  if (button) openBooking(button.dataset.book);
});
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const bus = buses.find((item) => item.id === selectedBusId);
  const data = new FormData(event.currentTarget);
  const passengerCount = Number(data.get("passengers"));
  const availability = bus && availableSeats(bus, travelDate());
  const freeSeats = bus ? Array.from({ length: bus.seats }, (_, index) => String(index + 1))
    .filter((seat) => !availability.used.has(seat)) : [];
  const firstSeat = String(data.get("seat"));
  if (!bus || !freeSeats.includes(firstSeat) || freeSeats.length < passengerCount) {
    showMessage("That seat is no longer available. Please choose another.");
    dialog.close();
    renderBuses();
    return;
  }
  const reservedSeats = [firstSeat, ...freeSeats.filter((seat) => seat !== firstSeat)].slice(0, passengerCount);
  const ticket = {
    id: crypto.randomUUID(), pnr: `WB${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    busId: bus.id, operator: bus.operator, from: bus.from, to: bus.to, date: travelDate(),
    name: String(data.get("name")).trim(), email: String(data.get("email")).trim(),
    phone: String(data.get("phone")).trim(), seats: reservedSeats, status: "Confirmed"
  };
  tickets.unshift(ticket);
  save(ticketKey, tickets);
  dialog.close();
  event.currentTarget.reset();
  renderBuses();
  renderTickets();
  showMessage(`Ticket confirmed. Your PNR is ${ticket.pnr}.`);
});
document.querySelector("#ticket-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cancel]");
  if (!button) return;
  const ticket = tickets.find((item) => item.id === button.dataset.cancel);
  if (!ticket || ticket.status !== "Confirmed") return;
  ticket.status = "Cancelled";
  save(ticketKey, tickets);
  renderBuses();
  renderTickets();
  showMessage("Ticket cancelled.");
});
document.querySelector("#admin-toggle").addEventListener("click", (event) => {
  const adminForm = document.querySelector("#admin-form");
  adminForm.hidden = !adminForm.hidden;
  event.currentTarget.textContent = adminForm.hidden ? "Show operator form" : "Hide operator form";
});
document.querySelector("#admin-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const route = {
    id: crypto.randomUUID(), operator: String(data.get("operator")).trim(),
    from: String(data.get("from")).trim(), to: String(data.get("to")).trim(),
    departure: String(data.get("departure")), arrival: String(data.get("arrival")),
    fare: Number(data.get("fare")), seats: Number(data.get("seats")), category: "New service"
  };
  if (route.from.toLowerCase() === route.to.toLowerCase()) {
    showMessage("The departure and arrival cities must differ.");
    return;
  }
  buses.push(route);
  save(busKey, buses);
  event.currentTarget.reset();
  renderBuses();
  showMessage("Bus service added.");
});
document.querySelector("[data-close]").addEventListener("click", () => dialog.close());
renderBuses();
renderTickets();
