const storageKeys = {
  hotels: "staywise-hotels",
  accounts: "staywise-accounts",
  bookings: "staywise-bookings",
  reviews: "staywise-reviews",
  session: "staywise-session"
};

const roomTypes = [
  { id: "standard", label: "Standard room", guests: 2 },
  { id: "deluxe", label: "Deluxe room", guests: 2 },
  { id: "suite", label: "Garden suite", guests: 2 },
  { id: "family", label: "Family room", guests: 4 }
];

const hotelDefaults = [
  {
    id: "fern-house",
    name: "The Fern House",
    city: "Jaipur, Rajasthan",
    tag: "A local favorite",
    description: "A quiet heritage hideaway with leafy courtyards and thoughtful Rajasthani touches.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Courtyard", "Breakfast", "Free Wi-Fi"],
    rooms: { standard: { price: 4200, quantity: 5 }, deluxe: { price: 5800, quantity: 4 }, suite: { price: 8400, quantity: 2 }, family: { price: 7600, quantity: 3 } }
  },
  {
    id: "azure-coast",
    name: "Azure Coast Resort",
    city: "Candolim, Goa",
    tag: "By the water",
    description: "Wake up to salt air, a palm-lined pool, and an easy stroll to the beach.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Pool", "Beach access", "Restaurant"],
    rooms: { standard: { price: 5600, quantity: 6 }, deluxe: { price: 7900, quantity: 4 }, suite: { price: 11200, quantity: 2 }, family: { price: 9800, quantity: 3 } }
  },
  {
    id: "northstar",
    name: "Northstar Boutique",
    city: "Manali, Himachal Pradesh",
    tag: "Mountain air",
    description: "A warm timber lodge with mountain views, fireside evenings, and trails nearby.",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Mountain view", "Fireplace", "Breakfast"],
    rooms: { standard: { price: 4900, quantity: 5 }, deluxe: { price: 6800, quantity: 3 }, suite: { price: 9400, quantity: 2 }, family: { price: 8300, quantity: 2 } }
  },
  {
    id: "old-town-grand",
    name: "Old Town Grand",
    city: "Fort Kochi, Kerala",
    tag: "A slower pace",
    description: "An intimate coastal retreat moments from galleries, cafés, and the old harbor.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Garden", "Local dining", "Free Wi-Fi"],
    rooms: { standard: { price: 3800, quantity: 5 }, deluxe: { price: 5200, quantity: 4 }, suite: { price: 7200, quantity: 2 }, family: { price: 6900, quantity: 2 } }
  }
];

function loadData(key, fallback) {
  const stored = localStorage.getItem(key);
  return stored === null ? fallback : JSON.parse(stored);
}

let hotels = loadData(storageKeys.hotels, hotelDefaults);
let accounts = loadData(storageKeys.accounts, []);
let bookings = loadData(storageKeys.bookings, []);
let reviews = loadData(storageKeys.reviews, [
  { id: crypto.randomUUID(), hotelId: "fern-house", author: "Mira", rating: 5, comment: "The courtyard was beautiful and the team made us feel at home." },
  { id: crypto.randomUUID(), hotelId: "azure-coast", author: "Arjun", rating: 5, comment: "A lovely base for a few slow days by the sea." },
  { id: crypto.randomUUID(), hotelId: "northstar", author: "Leah", rating: 4, comment: "Cozy rooms and a wonderful mountain view." },
  { id: crypto.randomUUID(), hotelId: "old-town-grand", author: "Dev", rating: 5, comment: "Quiet, friendly, and close to everything we wanted to see." }
]);
let session = JSON.parse(localStorage.getItem(storageKeys.session) || "null");
let selectedHotelId = "";

const byId = (id) => document.getElementById(id);
const accountDialog = byId("account-dialog");
const bookingDialog = byId("booking-dialog");
const editBookingDialog = byId("edit-booking-dialog");
const detailsDialog = byId("details-dialog");

function save(key, value) {
  localStorage.setItem(storageKeys[key], JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function dateOffset(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function dateToday() {
  return dateOffset(0);
}

function nextDate(value) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateOffset(1);
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" })
    .format(new Date(`${value}T12:00:00`));
}

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function hotelById(id) {
  return hotels.find((hotel) => hotel.id === id);
}

function roomById(id) {
  return roomTypes.find((room) => room.id === id);
}

function overlappingBookings(hotelId, roomType, checkIn, checkOut, excludedId = "") {
  return bookings.filter((booking) =>
    booking.id !== excludedId
    && booking.status === "Confirmed"
    && booking.hotelId === hotelId
    && booking.roomType === roomType
    && booking.checkIn < checkOut
    && checkIn < booking.checkOut
  );
}

function roomAvailability(hotel, roomType, checkIn, checkOut, excludedId = "") {
  const room = hotel.rooms[roomType];
  if (!room || !checkIn || !checkOut) return 0;
  return Math.max(0, room.quantity - overlappingBookings(hotel.id, roomType, checkIn, checkOut, excludedId).length);
}

function canChangeBooking(booking) {
  return booking.status === "Confirmed" && booking.checkIn >= dateOffset(3);
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.hidden = true;
  }, 3800);
}

function stars(rating) {
  return `${"★".repeat(rating)}${"☆".repeat(5 - rating)}`;
}

function hotelRating(hotelId) {
  const hotelReviews = reviews.filter((review) => review.hotelId === hotelId);
  if (!hotelReviews.length) return { average: 0, count: 0 };
  return {
    average: hotelReviews.reduce((total, review) => total + Number(review.rating), 0) / hotelReviews.length,
    count: hotelReviews.length
  };
}

function searchValues() {
  return {
    destination: byId("destination").value.trim().toLowerCase(),
    checkIn: byId("search-check-in").value,
    checkOut: byId("search-check-out").value,
    guests: Number(byId("search-guests").value)
  };
}

function isAvailableForSearch(hotel, query) {
  return roomTypes.some((room) =>
    room.guests >= query.guests
    && roomAvailability(hotel, room.id, query.checkIn, query.checkOut) > 0
  );
}

function renderHotels() {
  const query = searchValues();
  const visibleHotels = hotels.filter((hotel) =>
    (!query.destination || `${hotel.name} ${hotel.city}`.toLowerCase().includes(query.destination))
    && isAvailableForSearch(hotel, query)
  );

  byId("hotel-grid").innerHTML = visibleHotels.map((hotel) => {
    const queryReviews = hotelRating(hotel.id);
    const availableRoomTypes = roomTypes.filter((room) =>
      room.guests >= query.guests
      && roomAvailability(hotel, room.id, query.checkIn, query.checkOut) > 0
    );
    const lowestPrice = Math.min(...availableRoomTypes.map((room) => hotel.rooms[room.id].price));
    const roomOptions = availableRoomTypes.map((room) => `
      <option value="${room.id}">${escapeHtml(room.label)} · ${formatPrice(hotel.rooms[room.id].price)}/night</option>
    `).join("");
    return `
      <article class="hotel-card">
        <div class="hotel-image" style="background-image:url('${escapeHtml(hotel.image)}')">
          <span class="hotel-tag">${escapeHtml(hotel.tag)}</span>
          <span class="rating-pill" aria-label="${queryReviews.average.toFixed(1)} out of 5 stars">★ ${queryReviews.average.toFixed(1)}</span>
        </div>
        <div class="hotel-body">
          <p class="hotel-location">${escapeHtml(hotel.city)}</p>
          <div class="hotel-title-row"><h3>${escapeHtml(hotel.name)}</h3></div>
          <p class="hotel-description">${escapeHtml(hotel.description)}</p>
          <div class="amenity-list">${hotel.amenities.map((amenity) => `<span class="amenity">${escapeHtml(amenity)}</span>`).join("")}</div>
          <div class="room-picker">
            <label>Choose a room
              <select data-room-choice="${escapeHtml(hotel.id)}">${roomOptions}</select>
            </label>
            <div class="room-price"><strong>${formatPrice(lowestPrice)}</strong> starting / night</div>
          </div>
          <div class="card-actions">
            <button class="text-button" type="button" data-details="${escapeHtml(hotel.id)}">Details & reviews (${queryReviews.count})</button>
            <button class="button button-primary small-button" type="button" data-book="${escapeHtml(hotel.id)}">Choose stay →</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  byId("stay-count").textContent = String(visibleHotels.length);
  byId("no-stays").hidden = visibleHotels.length > 0;
  if (query.checkIn && query.checkOut) {
    byId("search-summary").textContent = `${formatDate(query.checkIn)} – ${formatDate(query.checkOut)} · ${query.guests} ${query.guests === 1 ? "guest" : "guests"}`;
  } else {
    byId("search-summary").textContent = "A few of our favorite places to land.";
  }
}

function renderBookings() {
  const signedInGuest = Boolean(session && session.role !== "admin");
  byId("trip-message").textContent = session?.role === "admin"
    ? "Administrator account. Manage all reservations from the property dashboard."
    : signedInGuest
      ? `Welcome back, ${session.name}. Here are your reservations.`
      : "Sign in to view and manage your reservations.";
  byId("profile-area").hidden = !signedInGuest;
  if (signedInGuest) {
    byId("profile-form").elements.name.value = session.name;
    byId("profile-form").elements.email.value = session.email;
  }

  const myBookings = signedInGuest
    ? bookings.filter((booking) => booking.email.toLowerCase() === session.email.toLowerCase())
    : [];
  byId("booking-list").innerHTML = myBookings.length ? myBookings.map((booking) => {
    const canManage = canChangeBooking(booking);
    const room = roomById(booking.roomType);
    return `
      <article class="booking-card">
        <div>
          <h3>${escapeHtml(booking.hotelName)}</h3>
          <p>${escapeHtml(booking.city)} · ${escapeHtml(room?.label || booking.roomType)}</p>
          <span class="booking-status ${booking.status === "Cancelled" ? "cancelled" : ""}">${escapeHtml(booking.status)}</span>
        </div>
        <div>
          <p><strong>${formatDate(booking.checkIn)} – ${formatDate(booking.checkOut)}</strong></p>
          <p>${escapeHtml(booking.guests)} ${Number(booking.guests) === 1 ? "guest" : "guests"} · ${escapeHtml(booking.guest)}</p>
          <p>Booking ref: ${escapeHtml(booking.id.slice(0, 8).toUpperCase())}</p>
        </div>
        <div class="booking-actions">
          ${booking.status === "Confirmed" && canManage ? `
            <button class="button button-outline small-button" type="button" data-edit-booking="${escapeHtml(booking.id)}">Change dates</button>
            <button class="button button-danger small-button" type="button" data-cancel-booking="${escapeHtml(booking.id)}">Cancel</button>
          ` : booking.status === "Confirmed" ? `<span class="muted">Changes close 3 days before arrival</span>` : ""}
        </div>
      </article>
    `;
  }).join("") : signedInGuest
    ? '<p class="empty-state">No bookings yet. Find a stay for your next trip.</p>'
    : "";
}

function renderAdmin() {
  const isAdmin = session?.role === "admin";
  byId("admin-dashboard").hidden = !isAdmin;
  byId("admin-button").hidden = !isAdmin;
  if (!isAdmin) return;

  byId("inventory-list").innerHTML = hotels.map((hotel) => `
    <article class="inventory-hotel">
      <h4>${escapeHtml(hotel.name)} · ${escapeHtml(hotel.city)}</h4>
      ${roomTypes.map((room) => `
        <form class="inventory-form" data-inventory-hotel="${escapeHtml(hotel.id)}" data-inventory-room="${room.id}">
          <span>${escapeHtml(room.label)} (up to ${room.guests} guests)</span>
          <label>Nightly price (Rs.)<input name="price" type="number" min="1" step="1" value="${hotel.rooms[room.id].price}" required></label>
          <label>Room quantity<input name="quantity" type="number" min="0" step="1" value="${hotel.rooms[room.id].quantity}" required></label>
          <button class="button button-outline small-button" type="submit">Save</button>
        </form>
      `).join("")}
    </article>
  `).join("");

  byId("admin-booking-list").innerHTML = bookings.length ? bookings.map((booking) => `
    <article class="admin-booking-card">
      <strong>${escapeHtml(booking.hotelName)}</strong>
      <span class="booking-status ${booking.status === "Cancelled" ? "cancelled" : ""}">${escapeHtml(booking.status)}</span>
      <form class="admin-booking-form" data-admin-booking="${escapeHtml(booking.id)}">
        <label>Guest<input name="guest" value="${escapeHtml(booking.guest)}" required></label>
        <label>Email<input name="email" type="email" value="${escapeHtml(booking.email)}" required></label>
        <label>Room type<select name="roomType">${roomTypes.map((room) => `<option value="${room.id}" ${room.id === booking.roomType ? "selected" : ""}>${escapeHtml(room.label)}</option>`).join("")}</select></label>
        <label>Guests<input name="guests" type="number" min="1" max="4" value="${booking.guests}" required></label>
        <label>Check in<input name="checkIn" type="date" value="${booking.checkIn}" required></label>
        <label>Check out<input name="checkOut" type="date" value="${booking.checkOut}" required></label>
        <div class="admin-booking-actions">
          <button class="button button-outline small-button" type="submit">Save changes</button>
          ${booking.status === "Confirmed" ? `<button class="button button-danger small-button" type="button" data-admin-cancel="${escapeHtml(booking.id)}">Cancel booking</button>` : ""}
        </div>
      </form>
    </article>
  `).join("") : '<p class="muted">There are no reservations yet.</p>';
}

function renderPage() {
  byId("account-button").hidden = Boolean(session);
  byId("logout-button").hidden = !session;
  byId("account-name").hidden = !session;
  byId("account-name").textContent = session?.name || "";
  renderHotels();
  renderBookings();
  renderAdmin();
}

function openAccountDialog(showRegister = false) {
  byId("login-form").hidden = showRegister;
  byId("register-form").hidden = !showRegister;
  byId("account-title").textContent = showRegister ? "Create your account" : "Sign in";
  byId("account-switch").innerHTML = showRegister
    ? 'Already have an account? <button id="show-login" type="button" class="text-button">Sign in</button>'
    : 'New to Staywise? <button id="show-register" type="button" class="text-button">Create an account</button>';
  byId("admin-hint").hidden = showRegister;
  accountDialog.showModal();
}

function openBookingDialog(hotelId, roomType) {
  if (!session) {
    showToast("Sign in or create an account before booking.");
    openAccountDialog();
    return;
  }
  const hotel = hotelById(hotelId);
  if (!hotel) return;
  const query = searchValues();
  const bookingForm = byId("booking-form");
  const roomSelect = bookingForm.elements.roomType;
  const availableRooms = roomTypes.filter((room) =>
    room.guests >= query.guests
    && roomAvailability(hotel, room.id, query.checkIn, query.checkOut) > 0
  );
  roomSelect.innerHTML = availableRooms.map((room) => `
    <option value="${room.id}" ${room.id === roomType ? "selected" : ""}>
      ${escapeHtml(room.label)} · ${formatPrice(hotel.rooms[room.id].price)}/night
    </option>
  `).join("");
  byId("booking-hotel").textContent = `${hotel.name} · ${hotel.city}`;
  bookingForm.elements.checkIn.value = query.checkIn;
  bookingForm.elements.checkOut.value = query.checkOut;
  bookingForm.elements.checkIn.min = dateToday();
  bookingForm.elements.checkOut.min = query.checkIn;
  bookingForm.elements.guests.value = String(query.guests);
  bookingForm.elements.guest.value = session.name;
  bookingForm.elements.email.value = session.email;
  bookingForm.elements.email.readOnly = true;
  bookingForm.dataset.hotelId = hotel.id;
  bookingDialog.showModal();
}

function renderHotelDetails(hotelId) {
  const hotel = hotelById(hotelId);
  if (!hotel) return;
  selectedHotelId = hotelId;
  const rating = hotelRating(hotelId);
  const hotelReviews = reviews.filter((review) => review.hotelId === hotelId);
  byId("hotel-details").innerHTML = `
    <div class="hotel-image" style="background-image:url('${escapeHtml(hotel.image)}')"><span class="hotel-tag">${escapeHtml(hotel.tag)}</span></div>
    <p class="eyebrow">${escapeHtml(hotel.city)}</p>
    <h2>${escapeHtml(hotel.name)}</h2>
    <p class="muted">${escapeHtml(hotel.description)}</p>
    <p><strong>${rating.average.toFixed(1)} / 5</strong> · ${rating.count} guest ${rating.count === 1 ? "review" : "reviews"}</p>
    <div class="review-list">${hotelReviews.length ? hotelReviews.map((review) => `
      <article class="review-item">
        <strong>${escapeHtml(review.author)} · <span aria-label="${review.rating} stars">${stars(Number(review.rating))}</span></strong>
        <p>${escapeHtml(review.comment)}</p>
      </article>
    `).join("") : '<p class="muted">Be the first to review this stay.</p>'}</div>
    <form id="review-form" class="review-form">
      <h3>Share your experience</h3>
      ${session ? `
        <label>Your rating<select name="rating"><option value="5">5 — Loved it</option><option value="4">4 — Great</option><option value="3">3 — Good</option><option value="2">2 — Could be better</option><option value="1">1 — Not for me</option></select></label>
        <label>Your review<textarea name="comment" rows="3" maxlength="400" required></textarea></label>
        <button class="button button-primary" type="submit">Post review</button>
      ` : '<p class="muted">Sign in to leave a review.</p>'}
    </form>
  `;
  if (!detailsDialog.open) detailsDialog.showModal();
}

function saveBookingDates(booking, checkIn, checkOut, guests, roomType, excludedId = booking.id) {
  const hotel = hotelById(booking.hotelId);
  const room = roomById(roomType);
  if (!hotel || !room) return "Choose a valid room type.";
  if (!checkIn || !checkOut || checkIn < dateToday() || checkOut <= checkIn) {
    return "Choose a valid check-in and check-out date.";
  }
  if (Number(guests) < 1 || Number(guests) > room.guests) {
    return `${room.label} accommodates up to ${room.guests} guests.`;
  }
  if (roomAvailability(hotel, roomType, checkIn, checkOut, excludedId) < 1) {
    return "That room is not available for those dates.";
  }
  booking.checkIn = checkIn;
  booking.checkOut = checkOut;
  booking.guests = Number(guests);
  booking.roomType = roomType;
  booking.roomLabel = room.label;
  return "";
}

function updateBookingForm(form, booking, isAdmin) {
  const data = new FormData(form);
  const roomType = String(data.get("roomType"));
  const checkIn = String(data.get("checkIn"));
  const checkOut = String(data.get("checkOut"));
  const guests = String(data.get("guests"));
  const error = saveBookingDates(booking, checkIn, checkOut, guests, roomType);
  if (error) {
    showToast(error);
    return false;
  }
  if (isAdmin) {
    booking.guest = String(data.get("guest")).trim();
    booking.email = String(data.get("email")).trim().toLowerCase();
  }
  save("bookings", bookings);
  showToast(isAdmin ? "Reservation updated." : "Your reservation dates have changed.");
  renderPage();
  return true;
}

byId("search-check-in").value = dateOffset(7);
byId("search-check-out").value = dateOffset(9);
byId("search-check-in").min = dateToday();
byId("search-check-out").min = dateOffset(1);

byId("search-check-in").addEventListener("change", () => {
  const checkIn = byId("search-check-in").value;
  const minCheckOut = checkIn ? nextDate(checkIn) : dateOffset(1);
  byId("search-check-out").min = minCheckOut;
  if (byId("search-check-out").value <= checkIn) {
    byId("search-check-out").value = minCheckOut;
  }
});

byId("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const { checkIn, checkOut } = searchValues();
  if (checkIn < dateToday() || checkOut <= checkIn) {
    showToast("Choose a future check-in date and a later check-out date.");
    return;
  }
  renderHotels();
  byId("stays").scrollIntoView({ behavior: "smooth" });
});

byId("hotel-grid").addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details]");
  if (detailsButton) {
    renderHotelDetails(detailsButton.dataset.details);
    return;
  }
  const bookButton = event.target.closest("[data-book]");
  if (!bookButton) return;
  const roomSelect = document.querySelector(`[data-room-choice="${CSS.escape(bookButton.dataset.book)}"]`);
  openBookingDialog(bookButton.dataset.book, roomSelect?.value || roomTypes[0].id);
});

byId("booking-form").elements.checkIn.addEventListener("change", (event) => {
  const checkOut = byId("booking-form").elements.checkOut;
  const minCheckOut = nextDate(event.target.value);
  checkOut.min = minCheckOut;
  if (checkOut.value <= event.target.value) {
    checkOut.value = minCheckOut;
  }
});

byId("edit-booking-form").elements.checkIn.addEventListener("change", (event) => {
  const checkOut = byId("edit-booking-form").elements.checkOut;
  const minCheckOut = nextDate(event.target.value);
  checkOut.min = minCheckOut;
  if (checkOut.value <= event.target.value) checkOut.value = minCheckOut;
});

byId("edit-booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const booking = bookings.find((item) => item.id === form.dataset.bookingId);
  if (!booking || !canChangeBooking(booking)) {
    showToast("Changes close three days before arrival.");
    editBookingDialog.close();
    return;
  }
  const data = new FormData(form);
  const error = saveBookingDates(
    booking,
    String(data.get("checkIn")),
    String(data.get("checkOut")),
    String(data.get("guests")),
    String(data.get("roomType"))
  );
  if (error) {
    showToast(error);
    return;
  }
  save("bookings", bookings);
  editBookingDialog.close();
  renderPage();
  showToast("Your reservation has been updated.");
});

byId("booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const hotel = hotelById(form.dataset.hotelId);
  const room = roomById(String(data.get("roomType")));
  if (!hotel || !room) {
    showToast("Choose an available hotel room.");
    return;
  }
  const checkIn = String(data.get("checkIn"));
  const checkOut = String(data.get("checkOut"));
  const guests = Number(data.get("guests"));
  if (checkIn < dateToday() || checkOut <= checkIn) {
    showToast("Choose a future check-in date and a later check-out date.");
    return;
  }
  if (guests > room.guests) {
    showToast(`${room.label} accommodates up to ${room.guests} guests.`);
    return;
  }
  if (roomAvailability(hotel, room.id, checkIn, checkOut) < 1) {
    showToast("That room just became unavailable. Please choose another.");
    renderHotels();
    return;
  }
  const booking = {
    id: crypto.randomUUID(),
    hotelId: hotel.id,
    hotelName: hotel.name,
    city: hotel.city,
    roomType: room.id,
    roomLabel: room.label,
    guest: String(data.get("guest")).trim(),
    email: String(data.get("email")).trim().toLowerCase(),
    checkIn,
    checkOut,
    guests,
    status: "Confirmed"
  };
  bookings.unshift(booking);
  save("bookings", bookings);
  form.reset();
  bookingDialog.close();
  renderPage();
  showToast(`You're booked! Reference ${booking.id.slice(0, 8).toUpperCase()}.`);
  byId("my-trips").scrollIntoView({ behavior: "smooth" });
});

byId("booking-list").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-booking]");
  if (editButton) {
    const booking = bookings.find((item) => item.id === editButton.dataset.editBooking);
    if (!booking || !canChangeBooking(booking)) {
      showToast("Changes close three days before arrival.");
      return;
    }
    const hotel = hotelById(booking.hotelId);
    if (!hotel) {
      showToast("The property for this reservation could not be found.");
      return;
    }
    const form = byId("edit-booking-form");
    form.dataset.bookingId = booking.id;
    form.elements.roomType.innerHTML = roomTypes.map((room) => `
      <option value="${room.id}" ${room.id === booking.roomType ? "selected" : ""}>${escapeHtml(room.label)}</option>
    `).join("");
    form.elements.checkIn.value = booking.checkIn;
    form.elements.checkOut.value = booking.checkOut;
    form.elements.checkIn.min = dateToday();
    form.elements.checkOut.min = nextDate(booking.checkIn);
    form.elements.guests.value = String(booking.guests);
    byId("edit-booking-hotel").textContent = `${booking.hotelName} · ${hotel.city}`;
    editBookingDialog.showModal();
    return;
  }
  const cancelButton = event.target.closest("[data-cancel-booking]");
  if (!cancelButton) return;
  const booking = bookings.find((item) => item.id === cancelButton.dataset.cancelBooking);
  if (!booking || !canChangeBooking(booking)) {
    showToast("Cancellations close three days before arrival.");
    return;
  }
  booking.status = "Cancelled";
  save("bookings", bookings);
  renderPage();
  showToast("Your reservation was cancelled.");
});

byId("profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!session || session.role === "admin") return;
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim().toLowerCase();
  if (accounts.some((account) => account.email === email && account.email !== session.email)) {
    showToast("That email is already in use.");
    return;
  }
  const account = accounts.find((item) => item.email === session.email);
  if (!account) {
    showToast("Your demo account could not be found.");
    return;
  }
  bookings.forEach((booking) => {
    if (booking.email.toLowerCase() === session.email.toLowerCase()) booking.email = email;
  });
  account.name = name;
  account.email = email;
  session = { ...session, name, email };
  localStorage.setItem(storageKeys.session, JSON.stringify(session));
  save("accounts", accounts);
  save("bookings", bookings);
  renderPage();
  showToast("Your profile was updated.");
});

byId("account-button").addEventListener("click", () => openAccountDialog());
byId("logout-button").addEventListener("click", () => {
  session = null;
  localStorage.removeItem(storageKeys.session);
  renderPage();
  showToast("You have been signed out.");
});
byId("admin-button").addEventListener("click", () => byId("admin-dashboard").scrollIntoView({ behavior: "smooth" }));

byId("account-dialog").addEventListener("click", (event) => {
  if (event.target.closest("#show-register")) {
    openAccountDialog(true);
  } else if (event.target.closest("#show-login")) {
    openAccountDialog(false);
  }
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => byId(button.dataset.close).close());
});

byId("login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get("email")).trim().toLowerCase();
  const password = String(data.get("password"));
  const account = email === "admin@staywise.local" && password === "admin123"
    ? { name: "Staywise Admin", email, role: "admin" }
    : accounts.find((item) => item.email === email && item.password === password);
  if (!account) {
    showToast("Email or password is incorrect.");
    return;
  }
  session = { name: account.name, email: account.email, role: account.role };
  localStorage.setItem(storageKeys.session, JSON.stringify(session));
  event.currentTarget.reset();
  accountDialog.close();
  renderPage();
  showToast(`Welcome back, ${session.name}.`);
});

byId("register-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get("email")).trim().toLowerCase();
  if (accounts.some((account) => account.email === email) || email === "admin@staywise.local") {
    showToast("That email is already registered.");
    return;
  }
  const account = {
    id: crypto.randomUUID(),
    name: String(data.get("name")).trim(),
    email,
    password: String(data.get("password")),
    role: "guest"
  };
  accounts.push(account);
  save("accounts", accounts);
  session = { name: account.name, email: account.email, role: account.role };
  localStorage.setItem(storageKeys.session, JSON.stringify(session));
  event.currentTarget.reset();
  accountDialog.close();
  renderPage();
  showToast("Your account is ready. Happy travels!");
});

byId("details-dialog").addEventListener("submit", (event) => {
  if (event.target.id !== "review-form") return;
  event.preventDefault();
  if (!session || session.role === "admin") {
    showToast("Sign in as a guest to leave a review.");
    return;
  }
  const data = new FormData(event.target);
  reviews.unshift({
    id: crypto.randomUUID(),
    hotelId: selectedHotelId,
    author: session.name,
    rating: Number(data.get("rating")),
    comment: String(data.get("comment")).trim()
  });
  save("reviews", reviews);
  renderHotelDetails(selectedHotelId);
  renderHotels();
  showToast("Thanks for sharing your stay.");
});

byId("inventory-list").addEventListener("submit", (event) => {
  if (!event.target.matches(".inventory-form")) return;
  event.preventDefault();
  const form = event.target;
  const hotel = hotelById(form.dataset.inventoryHotel);
  const roomType = form.dataset.inventoryRoom;
  if (!hotel || !hotel.rooms[roomType]) {
    showToast("This room type could not be found.");
    return;
  }
  const data = new FormData(form);
  const price = Number(data.get("price"));
  const quantity = Number(data.get("quantity"));
  if (!Number.isInteger(price) || price < 1 || !Number.isInteger(quantity) || quantity < 0) {
    showToast("Enter a positive whole-number price and a non-negative whole room quantity.");
    return;
  }
  const peakReservations = (() => {
    const intervals = bookings
      .filter((booking) => booking.status === "Confirmed" && booking.hotelId === hotel.id && booking.roomType === roomType)
      .flatMap((booking) => [
        { date: booking.checkIn, change: 1 },
        { date: booking.checkOut, change: -1 }
      ])
      .sort((a, b) => a.date.localeCompare(b.date) || a.change - b.change);
    let current = 0;
    let peak = 0;
    intervals.forEach((interval) => {
      current += interval.change;
      peak = Math.max(peak, current);
    });
    return peak;
  })();
  if (quantity < peakReservations) {
    showToast(`Keep at least ${peakReservations} rooms for existing reservations.`);
    return;
  }
  hotel.rooms[roomType] = { price, quantity };
  save("hotels", hotels);
  renderPage();
  showToast("Room price and availability updated.");
});

byId("admin-booking-list").addEventListener("submit", (event) => {
  if (!event.target.matches(".admin-booking-form")) return;
  event.preventDefault();
  const booking = bookings.find((item) => item.id === event.target.dataset.adminBooking);
  if (!booking || booking.status !== "Confirmed") {
    showToast("Only confirmed reservations can be edited.");
    return;
  }
  updateBookingForm(event.target, booking, true);
});

byId("admin-booking-list").addEventListener("click", (event) => {
  const cancelButton = event.target.closest("[data-admin-cancel]");
  if (!cancelButton) return;
  const booking = bookings.find((item) => item.id === cancelButton.dataset.adminCancel);
  if (!booking || booking.status !== "Confirmed") return;
  booking.status = "Cancelled";
  save("bookings", bookings);
  renderPage();
  showToast("Reservation cancelled by an administrator.");
});

byId("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  showToast("Thanks for your note. This demo does not send real email.");
});

renderPage();
