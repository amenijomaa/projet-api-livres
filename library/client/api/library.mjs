import { API_URL } from "../config.mjs";

export async function getBooks() {
  const response = await fetch(`${API_URL}/books/`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les livres.");
  }

  return response.json();
}

export async function getAuthors() {
  const response = await fetch(`${API_URL}/authors/`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les auteurs.");
  }

  return response.json();
}

export async function getReaders() {
  const response = await fetch(`${API_URL}/readers/`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les lecteurs.");
  }

  return response.json();
}