"use client";
import { Book } from "@/lib/api";
import styles from "./BookCard.module.css";

interface Props {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

const genreColors: Record<string, string> = {
  Fiction: "#7eb8f7",
  Technology: "#7ef7c0",
  "Self-Help": "#f7d97e",
  Productivity: "#c47ef7",
  default: "#f0ebe0",
};

export default function BookCard({ book, onEdit, onDelete }: Props) {
  const color = genreColors[book.genre ?? ""] ?? genreColors.default;

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.year}>{book.year}</span>
        {book.genre && (
          <span className={styles.genre} style={{ color, borderColor: color + "44", background: color + "11" }}>
            {book.genre}
          </span>
        )}
      </div>
      <h3 className={styles.title}>{book.title}</h3>
      <p className={styles.author}>by {book.author}</p>
      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={() => onEdit(book)}>Edit</button>
        <button className={styles.deleteBtn} onClick={() => onDelete(book.id)}>Delete</button>
      </div>
    </div>
  );
}
