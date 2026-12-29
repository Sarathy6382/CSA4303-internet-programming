const storage = {
  books: "library-books",
  materials: "library-materials",
  accounts: "library-accounts",
  loans: "library-loans",
  session: "library-session"
};

const defaults = {
  books: [
    { id: crypto.randomUUID(), title: "Web Programming Basics", author: "A. Kumar", category: "Internet Programming", copies: 3 },
    { id: crypto.randomUUID(), title: "JavaScript for Beginners", author: "R. Martin", category: "Programming", copies: 2 },
    { id: crypto.randomUUID(), title: "Database Systems", author: "S. Nair", category: "Computer Science", copies: 1 }
  ],
  materials: [
    { id: crypto.randomUUID(), title: "HTML and CSS Notes", year: "1", semester: "1", url: "https://developer.mozilla.org/en-US/docs/Learn" },
    { id: crypto.randomUUID(), title: "JavaScript Guide", year: "2", semester: "1", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" }
  ]
};

function readData(name, fallback = []) {
  const saved = localStorage.getItem(storage[name]);
  if (saved) return JSON.parse(saved);
  if (defaults[name]) {
    localStorage.setItem(storage[name], JSON.stringify(defaults[name]));
    return defaults[name];
  }
  return fallback;
}

let books = readData("books");
let materials = readData("materials");
let accounts = readData("accounts");
let loans = readData("loans");
let session = JSON.parse(localStorage.getItem(storage.session) || "null");

const byId = (id) => document.getElementById(id);
const accountDialog = byId("account-dialog");

function save(name, value) {
  localStorage.setItem(storage[name], JSON.stringify(value));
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

function today() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(date, days) {
  const result = new Date(`${date}T00:00:00`);
  result.setDate(result.getDate() + days);
  return result.toISOString().slice(0, 10);
}

function fineFor(loan) {
  const endDate = loan.returnedDate || today();
  const daysLate = Math.max(0, Math.floor(
    (new Date(`${endDate}T00:00:00`) - new Date(`${loan.dueDate}T00:00:00`)) / 86400000
  ));
  return daysLate * 10;
}

function showMessage(message) {
  const element = byId("message");
  element.textContent = message;
  element.hidden = false;
  window.setTimeout(() => {
    element.hidden = true;
  }, 3000);
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function renderBooks() {
  const query = byId("search").value.trim().toLowerCase();
  const visible = books.filter((book) =>
    `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(query)
  );

  byId("book-list").innerHTML = visible.length ? visible.map((book) => `
    <article class="book-card">
      <h3>${escapeHtml(book.title)}</h3>
      <p>By ${escapeHtml(book.author)}</p>
      <p>Subject: ${escapeHtml(book.category)}</p>
      <p>Available copies: ${book.copies}</p>
      ${session?.role === "student" && book.copies > 0
        ? `<button type="button" data-borrow="${book.id}">Borrow</button>`
        : ""}
      ${session?.role === "admin"
        ? `<div><button type="button" data-edit="${book.id}">Edit</button>
           <button type="button" data-delete="${book.id}">Delete</button></div>`
        : ""}
    </article>
  `).join("") : "<p>No books match your search.</p>";
}

function renderMaterials() {
  const year = byId("year-filter").value;
  const semester = byId("semester-filter").value;
  const visible = materials.filter((material) =>
    (!year || material.year === year) && (!semester || material.semester === semester)
  );

  byId("material-list").innerHTML = visible.length ? visible.map((material) => {
    const link = safeUrl(material.url);
    return `
      <article class="material-card">
        <strong>${escapeHtml(material.title)}</strong>
        <span>Year ${escapeHtml(material.year)}, Semester ${escapeHtml(material.semester)}</span>
        ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener">Open material</a>` : ""}
      </article>
    `;
  }).join("") : "<p>No materials found for this year and semester.</p>";
}

function renderLoans() {
  const myLoans = loans.filter((loan) => loan.borrowerEmail === session?.email);
  const totalFine = myLoans.reduce((sum, loan) => sum + fineFor(loan), 0);
  byId("fine-total").textContent = `Current fine: Rs. ${totalFine}`;
  byId("history").innerHTML = myLoans.length ? myLoans.map((loan) => `
    <article class="loan-card">
      <strong>${escapeHtml(loan.title)}</strong>
      <span>Issued: ${loan.issueDate} · Due: ${loan.dueDate}</span>
      <span>${loan.returnedDate ? `Returned: ${loan.returnedDate}` : "Status: Borrowed"}</span>
      <span>Fine: Rs. ${fineFor(loan)}</span>
    </article>
  `).join("") : "No borrowed books yet.";

  byId("admin-loans").innerHTML = loans.length ? loans.map((loan) => `
    <article class="loan-card">
      <strong>${escapeHtml(loan.title)}</strong>
      <span>Borrower: ${escapeHtml(loan.borrowerEmail)}</span>
      <span>Issued: ${loan.issueDate} · Due: ${loan.dueDate}</span>
      <span>${loan.returnedDate ? `Returned: ${loan.returnedDate}` : `Fine: Rs. ${fineFor(loan)}`}</span>
      ${loan.returnedDate ? "" : `<button type="button" data-return="${loan.id}">Mark returned</button>`}
    </article>
  `).join("") : "<p>No book loans yet.</p>";
}

function renderIssueOptions() {
  byId("issue-form").elements.userId.innerHTML = accounts
    .filter((account) => account.role === "student")
    .map((account) => `<option value="${escapeHtml(account.email)}">${escapeHtml(account.name)} (${escapeHtml(account.email)})</option>`)
    .join("");
  byId("issue-form").elements.bookId.innerHTML = books
    .map((book) => `<option value="${book.id}">${escapeHtml(book.title)} (${book.copies} available)</option>`)
    .join("");
}

function renderPage() {
  const isAdmin = session?.role === "admin";
  byId("welcome").textContent = session ? `Hello, ${session.name}` : "";
  byId("login-button").hidden = Boolean(session);
  byId("logout-button").hidden = !session;
  byId("admin-link").hidden = !isAdmin;
  byId("admin").hidden = !isAdmin;
  renderBooks();
  renderMaterials();
  renderLoans();
  renderIssueOptions();
}

function addLoan(book, borrowerEmail) {
  if (!book || book.copies < 1) {
    showMessage("That book is not available.");
    return false;
  }
  book.copies -= 1;
  loans.unshift({
    id: crypto.randomUUID(),
    bookId: book.id,
    title: book.title,
    borrowerEmail,
    issueDate: today(),
    dueDate: addDays(today(), 14),
    returnedDate: ""
  });
  save("books", books);
  save("loans", loans);
  return true;
}

byId("login-button").addEventListener("click", () => {
  byId("register-view").hidden = true;
  byId("login-view").hidden = false;
  accountDialog.showModal();
});
byId("logout-button").addEventListener("click", () => {
  session = null;
  localStorage.removeItem(storage.session);
  renderPage();
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => byId(button.dataset.close).close());
});

byId("show-register").addEventListener("click", () => {
  byId("login-view").hidden = true;
  byId("register-view").hidden = false;
});
byId("show-login").addEventListener("click", () => {
  byId("register-view").hidden = true;
  byId("login-view").hidden = false;
});

byId("login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get("email")).trim().toLowerCase();
  const password = String(data.get("password"));
  const account = email === "admin@library.local" && password === "admin123"
    ? { name: "Librarian", email, role: "admin" }
    : accounts.find((item) => item.email === email && item.password === password);

  if (!account) {
    showMessage("Email or password is incorrect.");
    return;
  }
  session = { name: account.name, email: account.email, role: account.role };
  localStorage.setItem(storage.session, JSON.stringify(session));
  accountDialog.close();
  renderPage();
  showMessage("You are logged in.");
});

byId("register-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const email = String(data.get("email")).trim().toLowerCase();
  if (accounts.some((account) => account.email === email)) {
    showMessage("That email is already registered.");
    return;
  }
  const account = {
    id: crypto.randomUUID(),
    name: String(data.get("name")).trim(),
    email,
    password: String(data.get("password")),
    role: "student"
  };
  accounts.push(account);
  save("accounts", accounts);
  session = { name: account.name, email: account.email, role: account.role };
  localStorage.setItem(storage.session, JSON.stringify(session));
  event.currentTarget.reset();
  accountDialog.close();
  renderPage();
  showMessage("Student account created.");
});

byId("search").addEventListener("input", renderBooks);
byId("year-filter").addEventListener("change", renderMaterials);
byId("semester-filter").addEventListener("change", renderMaterials);

byId("book-list").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const book = books.find((item) => item.id === button.dataset.borrow
    || item.id === button.dataset.edit
    || item.id === button.dataset.delete);
  if (!book) return;

  if (button.dataset.borrow) {
    if (session?.role !== "student") {
      showMessage("Log in as a student to borrow books.");
      return;
    }
    if (addLoan(book, session.email)) {
      showMessage("Book borrowed. Return it within 14 days.");
      renderPage();
    }
  } else if (button.dataset.delete) {
    books = books.filter((item) => item.id !== book.id);
    save("books", books);
    renderPage();
    showMessage("Book deleted.");
  } else if (button.dataset.edit) {
    const title = prompt("Book title:", book.title);
    if (title === null) return;
    const author = prompt("Author:", book.author);
    if (author === null) return;
    const category = prompt("Subject:", book.category);
    if (category === null) return;
    book.title = title.trim() || book.title;
    book.author = author.trim() || book.author;
    book.category = category.trim() || book.category;
    save("books", books);
    renderPage();
  }
});

byId("book-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  books.push({
    id: crypto.randomUUID(),
    title: String(data.get("title")).trim(),
    author: String(data.get("author")).trim(),
    category: String(data.get("category")).trim(),
    copies: Number(data.get("copies"))
  });
  save("books", books);
  event.currentTarget.reset();
  renderPage();
  showMessage("Book added.");
});

byId("material-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const url = safeUrl(String(data.get("url")));
  if (!url) {
    showMessage("Enter a valid http or https material link.");
    return;
  }
  materials.push({
    id: crypto.randomUUID(),
    title: String(data.get("title")).trim(),
    year: String(data.get("year")),
    semester: String(data.get("semester")),
    url
  });
  save("materials", materials);
  event.currentTarget.reset();
  renderMaterials();
  showMessage("Study material added.");
});

byId("issue-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const book = books.find((item) => item.id === data.get("bookId"));
  if (addLoan(book, String(data.get("userId")))) {
    renderPage();
    showMessage("Book issued to student.");
  }
});

byId("admin-loans").addEventListener("click", (event) => {
  const button = event.target.closest("[data-return]");
  if (!button) return;
  const loan = loans.find((item) => item.id === button.dataset.return);
  if (!loan || loan.returnedDate) return;
  loan.returnedDate = today();
  const book = books.find((item) => item.id === loan.bookId);
  if (book) book.copies += 1;
  save("loans", loans);
  save("books", books);
  renderPage();
  showMessage("Book return recorded.");
});

byId("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  byId("contact-status").textContent = "Message received in this demo.";
});

renderPage();
