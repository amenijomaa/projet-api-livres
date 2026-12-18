export function findAuthor(book, authors) {
  return authors.find((author) => author.id === book.author);
}

export function readersOfBook(book, readers) {
  return readers.filter((reader) => reader.books.includes(book.id));
}

export function booksOfReader(reader, books) {
  return books.filter((book) => reader.books.includes(book.id));
}