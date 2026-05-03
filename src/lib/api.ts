// All API calls to the FastAPI backend live here.
// Base URL points to your running FastAPI server.
const API_BASE = "http://127.0.0.1:8000";

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre?: string;
}

export interface BookCreate {
  title: string;
  author: string;
  year: number;
  genre?: string;
}

// GET /books
export async function getAllBooks(): Promise<Book[]> {
  const res = await fetch(`${API_BASE}/books`);
  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
}

// GET /books/:id
export async function getBook(id: number): Promise<Book> {
  const res = await fetch(`${API_BASE}/books/${id}`);
  if (!res.ok) throw new Error("Book not found");
  return res.json();
}

// POST /books
export async function createBook(data: BookCreate): Promise<Book> {
  const res = await fetch(`${API_BASE}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create book");
  return res.json();
}

// PUT /books/:id
export async function updateBook(id: number, data: BookCreate): Promise<Book> {
  const res = await fetch(`${API_BASE}/books/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update book");
  return res.json();
}

// DELETE /books/:id
export async function deleteBook(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/books/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete book");
}
