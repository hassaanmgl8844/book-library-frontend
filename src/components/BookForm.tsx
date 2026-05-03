"use client";
import { useState } from "react";
import { Book, BookCreate } from "@/lib/api";
import styles from "./BookForm.module.css";

interface Props {
  initial?: Book;
  onSubmit: (data: BookCreate) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

export default function BookForm({ initial, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState<BookCreate>({
    title: initial?.title ?? "",
    author: initial?.author ?? "",
    year: initial?.year ?? new Date().getFullYear(),
    genre: initial?.genre ?? "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "year" ? Number(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>{initial ? "Edit Book" : "Add New Book"}</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Title <span className={styles.required}>*</span>
            <input
              className={styles.input}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. The Alchemist"
              required
            />
          </label>
          <label className={styles.label}>
            Author <span className={styles.required}>*</span>
            <input
              className={styles.input}
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="e.g. Paulo Coelho"
              required
            />
          </label>
          <div className={styles.row}>
            <label className={styles.label}>
              Year <span className={styles.required}>*</span>
              <input
                className={styles.input}
                name="year"
                type="number"
                value={form.year}
                onChange={handleChange}
                min={1000}
                max={2100}
                required
              />
            </label>
            <label className={styles.label}>
              Genre
              <input
                className={styles.input}
                name="genre"
                value={form.genre}
                onChange={handleChange}
                placeholder="e.g. Fiction"
              />
            </label>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? "Saving…" : initial ? "Update Book" : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
