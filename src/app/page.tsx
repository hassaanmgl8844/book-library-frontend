"use client";
import { useEffect, useState } from "react";
import { Book, BookCreate, getAllBooks, createBook, updateBook, deleteBook } from "@/lib/api";
import BookCard from "@/components/BookCard";
import BookForm from "@/components/BookForm";
import styles from "./page.module.css";

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  // Load all books on mount
  useEffect(() => {
    fetchBooks();
  }, []);

  async function fetchBooks() {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllBooks();
      setBooks(data);
    } catch {
      setError("Could not connect to the API. Make sure FastAPI is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }

  // Open form to add new book
  function handleAddClick() {
    setEditingBook(null);
    setShowForm(true);
  }

  // Open form to edit existing book
  function handleEdit(book: Book) {
    setEditingBook(book);
    setShowForm(true);
  }

  // Submit handler for both create and update
  async function handleFormSubmit(data: BookCreate) {
    setFormLoading(true);
    try {
      if (editingBook) {
        const updated = await updateBook(editingBook.id, data);
        setBooks((prev) => prev.map((b) => (b.id === editingBook.id ? updated : b)));
      } else {
        const created = await createBook(data);
        setBooks((prev) => [...prev, created]);
      }
      setShowForm(false);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setFormLoading(false);
    }
  }

  // Delete a book
  async function handleDelete(id: number) {
    if (!confirm("Delete this book?")) return;
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
    } catch {
      alert("Failed to delete book.");
    }
  }

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.heading}>Book Library</h1>
          <p className={styles.sub}>Connected to FastAPI · {books.length} books</p>
        </div>
        <button className={styles.addBtn} onClick={handleAddClick}>+ Add Book</button>
      </header>

      {/* States */}
      {loading && <p className={styles.status}>Loading books…</p>}
      {error   && <p className={styles.error}>{error}</p>}

      {/* Book Grid */}
      {!loading && !error && (
        books.length === 0
          ? <p className={styles.status}>No books yet. Add your first one!</p>
          : (
            <div className={styles.grid}>
              {books.map((book, i) => (
                <div key={book.id} style={{ animationDelay: `${i * 0.05}s` }}>
                  <BookCard book={book} onEdit={handleEdit} onDelete={handleDelete} />
                </div>
              ))}
            </div>
          )
      )}

      {/* Modal Form */}
      {showForm && (
        <BookForm
          initial={editingBook ?? undefined}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
          loading={formLoading}
        />
      )}
    </main>
  );
}
