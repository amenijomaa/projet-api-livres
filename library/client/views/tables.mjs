import { findAuthor, readersOfBook, booksOfReader } from "../utils/relations.mjs";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderBook(book, authors, readers) {
  const author = findAuthor(book, authors);
  const names = readersOfBook(book, readers).map((reader) => reader.name);

  return `
    <tr>
      <td>${escapeHtml(book.title)}</td>
      <td>${author ? escapeHtml(`${author.first_name} ${author.last_name}`) : ""}</td>
      <td>${escapeHtml(book.year)}</td>
      <td>${names.length ? escapeHtml(names.join(", ")) : "Aucun lecteur"}</td>
    </tr>
  `;
}

export function displayBooks(tbody, books, authors, readers) {
  tbody.innerHTML = books.length
    ? books.map((book) => renderBook(book, authors, readers)).join("")
    : `<tr><td colspan="4">Aucun livre enregistré.</td></tr>`;
}

function renderAuthor(author) {
  return `
    <tr>
      <td>${escapeHtml(author.last_name)}</td>
      <td>${escapeHtml(author.first_name)}</td>
    </tr>
  `;
}

export function displayAuthors(tbody, authors) {
  tbody.innerHTML = authors.length
    ? authors.map(renderAuthor).join("")
    : `<tr><td colspan="2">Aucun auteur enregistré.</td></tr>`;
}

function renderReader(reader, books) {
  const titles = booksOfReader(reader, books).map((book) => book.title);

  return `
    <tr>
      <td>${escapeHtml(reader.name)}</td>
      <td>${titles.length ? escapeHtml(titles.join(", ")) : "Ce lecteur n'a encore lu aucun livre."}</td>
    </tr>
  `;
}

export function displayReaders(tbody, readers, books) {
  tbody.innerHTML = readers.length
    ? readers.map((reader) => renderReader(reader, books)).join("")
    : `<tr><td colspan="2">Aucun lecteur enregistré.</td></tr>`;
}