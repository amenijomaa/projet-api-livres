import { getBooks, getAuthors, getReaders } from "./api/library.mjs";
import { displayBooks, displayAuthors, displayReaders } from "./views/tables.mjs";

const message = document.querySelector("#message");
const booksBody = document.querySelector("#books");
const authorsBody = document.querySelector("#authors");
const readersBody = document.querySelector("#readers");

try {
  const [books, authors, readers] = await Promise.all([
    getBooks(),
    getAuthors(),
    getReaders(),
  ]);

  displayBooks(booksBody, books, authors, readers);
  displayAuthors(authorsBody, authors);
  displayReaders(readersBody, readers, books);
} catch (error) {
  console.error(error);
  message.textContent = "Impossible de charger les données. Vérifie que l'API tourne (python manage.py runserver), puis recharge la page.";
  message.classList.remove("d-none");
  booksBody.innerHTML = "";
  authorsBody.innerHTML = "";
  readersBody.innerHTML = "";
}