const keys = {
  products: "butter-bloom-products",
  cart: "butter-bloom-cart",
  orders: "butter-bloom-orders",
  accounts: "butter-bloom-accounts",
  session: "butter-bloom-session"
};
const defaultProducts = [
  { id: "rose-pistachio", name: "Rose & Pistachio", category: "Celebration", description: "Pistachio sponge, rose cream, and a little crunch.", price: 1250, stock: 8, symbol: "❀" },
  { id: "chocolate-fudge", name: "Chocolate Fudge", category: "Birthday", description: "Deep cocoa layers with silky chocolate ganache.", price: 980, stock: 10, symbol: "♥" },
  { id: "lemon-cloud", name: "Lemon Cloud", category: "Everyday", description: "Bright lemon, soft vanilla, and whipped cream.", price: 890, stock: 7, symbol: "☼" },
  { id: "berry-garden", name: "Berry Garden", category: "Celebration", description: "Seasonal berries tucked into a light cream cake.", price: 1180, stock: 6, symbol: "✿" },
  { id: "vanilla-confetti", name: "Vanilla Confetti", category: "Birthday", description: "A classic vanilla bake with colorful sprinkles.", price: 760, stock: 12, symbol: "✧" },
  { id: "caramel-cloud", name: "Salted Caramel Cloud", category: "Everyday", description: "Brown sugar sponge, caramel ribbons, sea salt.", price: 940, stock: 5, symbol: "◇" }
];
function load(key, fallback) {
  const stored = localStorage.getItem(key);
  return stored === null ? fallback : JSON.parse(stored);
}
let products = load(keys.products, defaultProducts);
let cart = load(keys.cart, []);
let orders = load(keys.orders, []);
let accounts = load(keys.accounts, []);
let session = JSON.parse(localStorage.getItem(keys.session) || "null");
const byId = (id) => document.getElementById(id);
const accountDialog = byId("account-dialog");
const checkoutDialog = byId("checkout-dialog");
function save(key, value) {
  localStorage.setItem(keys[key], JSON.stringify(value));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function notify(text) {
  const message = byId("cake-message");
  message.textContent = text;
  message.hidden = false;
  clearTimeout(notify.timeoutId);
  notify.timeoutId = setTimeout(() => { message.hidden = true; }, 3500);
}
function money(value) {
  return `Rs. ${Number(value).toLocaleString("en-IN")}`;
}
function sizePrice(base, size) {
  return Math.round(base * ({ "0.5 kg": .65, "1 kg": 1, "2 kg": 1.8 }[size]));
}
function renderProducts() {
  const query = byId("product-search").value.trim().toLowerCase();
  const category = byId("category-filter").value;
  const matches = products.filter((product) =>
    (!category || product.category === category)
    && `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query)
  );
  byId("product-grid").innerHTML = matches.map((product) => `
    <article class="product-card">
      <div class="cake-art" data-category="${escapeHtml(product.category)}" aria-hidden="true">${escapeHtml(product.symbol || "✿")}</div>
      <div class="product-content">
        <div class="product-meta"><span>${escapeHtml(product.category)}</span><span>${product.stock} available</span></div>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <label>Size<select data-size="${escapeHtml(product.id)}"><option>0.5 kg</option><option selected>1 kg</option><option>2 kg</option></select></label>
        <label>Personal message<input data-message="${escapeHtml(product.id)}" maxlength="60" placeholder="Optional cake message"></label>
        <strong class="product-price">From ${money(product.price)}</strong>
        <button class="cake-button cake-dark add-to-cart" type="button" data-add="${escapeHtml(product.id)}" ${product.stock < 1 ? "disabled" : ""}>${product.stock < 1 ? "Sold out" : "Add to cart"}</button>
      </div>
    </article>
  `).join("");
  byId("product-empty").hidden = matches.length > 0;
}
function renderCart() {
  byId("cart-list").innerHTML = cart.map((item) => `
    <article class="cart-item">
      <div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.size)} · ${item.message ? `Message: “${escapeHtml(item.message)}”` : "No message"}</p><p>${money(item.unitPrice)} each</p></div>
      <div class="cart-item-controls"><label class="muted">Qty <input type="number" min="1" max="10" value="${item.quantity}" data-quantity="${escapeHtml(item.id)}" aria-label="Quantity for ${escapeHtml(item.name)}"></label><button class="remove-item" type="button" data-remove="${escapeHtml(item.id)}">Remove</button></div>
    </article>
  `).join("");
  const subtotal = cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
  byId("cart-count").textContent = String(cart.reduce((total, item) => total + item.quantity, 0));
  byId("cart-subtotal").textContent = money(subtotal);
  byId("cart-total").textContent = money(subtotal);
  byId("cart-empty").hidden = cart.length > 0;
  byId("cart-list").hidden = cart.length === 0;
  byId("checkout-button").disabled = cart.length === 0;
}
function renderOrders() {
  const isGuest = Boolean(session && session.role !== "admin");
  byId("order-message").textContent = session?.role === "admin"
    ? "Administrator account. Manage every order in the bakery dashboard."
    : isGuest ? `Orders for ${session.name}.` : "Sign in to see your order history.";
  const userOrders = isGuest ? orders.filter((order) => order.email === session.email) : [];
  byId("order-list").innerHTML = userOrders.map((order) => `
    <article class="order-card"><div><h3>Order ${escapeHtml(order.reference)}</h3><p>${escapeHtml(order.date)} · ${escapeHtml(order.recipient)}</p><p>${order.items.map((item) => `${escapeHtml(item.name)} (${escapeHtml(item.size)}) × ${item.quantity}`).join(", ")}</p><p>${escapeHtml(order.address)}</p></div><span class="order-status">${escapeHtml(order.status)}</span></article>
  `).join("");
}
function renderAdmin() {
  const isAdmin = session?.role === "admin";
  byId("admin-dashboard").hidden = !isAdmin;
  byId("admin-button").hidden = !isAdmin;
  if (!isAdmin) return;
  byId("admin-product-list").innerHTML = products.map((product) => `
    <form class="admin-product-row" data-product="${escapeHtml(product.id)}">
      <strong>${escapeHtml(product.name)}</strong>
      <label>Price (Rs.)<input name="price" type="number" min="1" step="1" value="${product.price}" required></label>
      <label>Available<input name="stock" type="number" min="0" step="1" value="${product.stock}" required></label>
      <button class="cake-button cake-light" type="submit">Update</button>
    </form>
  `).join("");
  byId("admin-order-list").innerHTML = orders.length ? orders.map((order) => `
    <article class="order-card"><div><h3>${escapeHtml(order.reference)} · ${escapeHtml(order.recipient)}</h3><p>${escapeHtml(order.email)} · ${escapeHtml(order.date)} · ${money(order.total)}</p><p>${escapeHtml(order.address)}</p></div><label class="admin-order">Status<select data-order-status="${escapeHtml(order.id)}"><option ${order.status === "Received" ? "selected" : ""}>Received</option><option ${order.status === "Preparing" ? "selected" : ""}>Preparing</option><option ${order.status === "Out for delivery" ? "selected" : ""}>Out for delivery</option><option ${order.status === "Delivered" ? "selected" : ""}>Delivered</option></select></label></article>
  `).join("") : '<p class="muted">No orders have been placed yet.</p>';
}
function renderPage() {
  byId("account-button").hidden = Boolean(session);
  byId("logout-button").hidden = !session;
  byId("user-label").hidden = !session;
  byId("user-label").textContent = session?.name || "";
  renderProducts();
  renderCart();
  renderOrders();
  renderAdmin();
}
function showAccount(register = false) {
  byId("login-form").hidden = register;
  byId("register-form").hidden = !register;
  byId("account-title").textContent = register ? "Create an account" : "Welcome back";
  byId("account-switch").innerHTML = register
    ? 'Already registered? <button class="cake-switch" type="button" data-login>Sign in</button>'
    : 'New here? <button class="cake-switch" type="button" data-register>Create an account</button>';
  accountDialog.showModal();
}

byId("product-search").addEventListener("input", renderProducts);
byId("category-filter").addEventListener("change", renderProducts);
byId("product-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  const quantityInCart = cart.filter((item) => item.productId === product?.id)
    .reduce((total, item) => total + item.quantity, 0);
  if (!product || quantityInCart >= product.stock) {
    notify("That cake is currently unavailable.");
    return;
  }
  const size = document.querySelector(`[data-size="${CSS.escape(product.id)}"]`).value;
  const message = document.querySelector(`[data-message="${CSS.escape(product.id)}"]`).value.trim();
  const item = {
    id: crypto.randomUUID(), productId: product.id, name: product.name,
    size, message, unitPrice: sizePrice(product.price, size), quantity: 1
  };
  cart.push(item);
  save("cart", cart);
  renderCart();
  notify(`${product.name} added to your cart.`);
});
byId("cart-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart = cart.filter((item) => item.id !== button.dataset.remove);
  save("cart", cart);
  renderCart();
});
byId("cart-list").addEventListener("change", (event) => {
  const input = event.target.closest("[data-quantity]");
  if (!input) return;
  const item = cart.find((entry) => entry.id === input.dataset.quantity);
  if (!item) return;
  const product = products.find((entry) => entry.id === item.productId);
  if (!product) {
    cart = cart.filter((entry) => entry.id !== item.id);
    save("cart", cart);
    renderCart();
    notify("This cake is no longer in the shop.");
    return;
  }
  const otherCartQuantity = cart.filter((entry) => entry.productId === item.productId && entry.id !== item.id)
    .reduce((total, entry) => total + entry.quantity, 0);
  const maxQuantity = Math.max(1, Math.min(10, product.stock - otherCartQuantity));
  item.quantity = Math.min(maxQuantity, Math.max(1, Number(input.value) || 1));
  input.value = String(item.quantity);
  save("cart", cart);
  renderCart();
});
byId("checkout-button").addEventListener("click", () => {
  if (!cart.length) return;
  if (!session || session.role === "admin") {
    notify("Sign in as a customer to check out.");
    showAccount();
    return;
  }
  const form = byId("checkout-form");
  form.elements.recipient.value = session.name;
  form.elements.email.value = session.email;
  form.elements.email.readOnly = true;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  form.elements.date.min = tomorrow.toISOString().slice(0, 10);
  checkoutDialog.showModal();
});
byId("checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const stockError = cart.find((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const totalQuantity = cart.filter((entry) => entry.productId === item.productId)
      .reduce((total, entry) => total + entry.quantity, 0);
    return !product || product.stock < totalQuantity;
  });
  if (stockError) {
    notify(`${stockError.name} is no longer available in that quantity.`);
    renderProducts();
    return;
  }
  const order = {
    id: crypto.randomUUID(), reference: `BB${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    email: session.email, recipient: String(data.get("recipient")).trim(),
    address: String(data.get("address")).trim(), date: String(data.get("date")),
    items: cart.map(({ name, size, quantity, unitPrice, productId }) => ({ name, size, quantity, unitPrice, productId })),
    total: cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
    status: "Received"
  };
  order.items.forEach((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    product.stock -= item.quantity;
  });
  orders.unshift(order);
  save("products", products);
  save("orders", orders);
  cart = [];
  save("cart", cart);
  checkoutDialog.close();
  event.currentTarget.reset();
  renderPage();
  notify(`Order ${order.reference} received. We’ll get baking!`);
});
byId("account-button").addEventListener("click", () => showAccount());
byId("logout-button").addEventListener("click", () => {
  session = null;
  localStorage.removeItem(keys.session);
  renderPage();
  notify("You have signed out.");
});
byId("admin-button").addEventListener("click", () => byId("admin-dashboard").scrollIntoView({ behavior: "smooth" }));
byId("account-switch").addEventListener("click", (event) => {
  if (event.target.closest("[data-register]")) showAccount(true);
  if (event.target.closest("[data-login]")) showAccount(false);
});
byId("login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get("email")).trim().toLowerCase();
  const password = String(data.get("password"));
  const account = email === "admin@butter.local" && password === "admin123"
    ? { name: "Bakery Admin", email, role: "admin" }
    : accounts.find((item) => item.email === email && item.password === password);
  if (!account) {
    notify("Email or password is incorrect.");
    return;
  }
  session = { name: account.name, email: account.email, role: account.role };
  localStorage.setItem(keys.session, JSON.stringify(session));
  event.currentTarget.reset();
  accountDialog.close();
  renderPage();
  notify(`Welcome, ${session.name}.`);
});
byId("register-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get("email")).trim().toLowerCase();
  if (email === "admin@butter.local" || accounts.some((account) => account.email === email)) {
    notify("That email is already registered.");
    return;
  }
  const account = { id: crypto.randomUUID(), name: String(data.get("name")).trim(), email, password: String(data.get("password")), role: "customer" };
  accounts.push(account);
  save("accounts", accounts);
  session = { name: account.name, email, role: account.role };
  localStorage.setItem(keys.session, JSON.stringify(session));
  event.currentTarget.reset();
  accountDialog.close();
  renderPage();
  notify("Your account is ready.");
});
byId("product-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  products.push({
    id: crypto.randomUUID(), name: String(data.get("name")).trim(),
    category: String(data.get("category")), description: "Freshly baked in our kitchen.",
    price: Number(data.get("price")), stock: Number(data.get("stock")), symbol: "✿"
  });
  save("products", products);
  event.currentTarget.reset();
  renderProducts();
  notify("Cake added to the shop.");
});
byId("admin-product-list").addEventListener("submit", (event) => {
  if (!event.target.matches(".admin-product-row")) return;
  event.preventDefault();
  const product = products.find((item) => item.id === event.target.dataset.product);
  if (!product) {
    notify("That product could not be found.");
    return;
  }
  const data = new FormData(event.target);
  const price = Number(data.get("price"));
  const stock = Number(data.get("stock"));
  if (!Number.isInteger(price) || price < 1 || !Number.isInteger(stock) || stock < 0) {
    notify("Enter a positive whole-number price and non-negative stock.");
    return;
  }
  product.price = price;
  product.stock = stock;
  save("products", products);
  renderPage();
  notify("Product details updated.");
});
byId("admin-order-list").addEventListener("change", (event) => {
  const select = event.target.closest("[data-order-status]");
  if (!select) return;
  const order = orders.find((item) => item.id === select.dataset.orderStatus);
  if (!order) {
    notify("Order could not be found.");
    return;
  }
  order.status = select.value;
  save("orders", orders);
  renderOrders();
  renderAdmin();
  notify("Order status updated.");
});
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => byId(button.dataset.close).close());
});
byId("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  notify("Thanks for your note. This demo does not send real email.");
});
renderPage();
