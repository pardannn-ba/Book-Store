import { useState } from 'react'
import initialBooks from './data/books.js'
import BookGrid from './components/BookGrid.jsx'
import BookFormModal from './components/BookFormModal.jsx'
import DeleteConfirmModal from './components/DeleteConfirmModal.jsx'

export default function App() {
  const [books, setBooks] = useState(initialBooks)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingBook, setEditingBook] = useState(null)

  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [deletingBook, setDeletingBook] = useState(null)

  const openAddForm = () => {
    setEditingBook(null)
    setIsFormOpen(true)
  }

  const openEditForm = (book) => {
    setEditingBook(book)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setEditingBook(null)
  }

  const handleSaveBook = (book) => {
    setBooks((prev) => {
      const exists = prev.some((b) => b.id === book.id)
      return exists ? prev.map((b) => (b.id === book.id ? book : b)) : [...prev, book]
    })
    closeForm()
  }

  const openDeleteConfirm = (book) => {
    setDeletingBook(book)
    setIsDeleteOpen(true)
  }

  const closeDeleteConfirm = () => {
    setIsDeleteOpen(false)
    setDeletingBook(null)
  }

  const handleConfirmDelete = () => {
    setBooks((prev) => prev.filter((b) => b.id !== deletingBook.id))
    closeDeleteConfirm()
  }

  return (
    <div className="min-h-screen bg-navy-950">
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-brass-400 uppercase">
              Katalog Perpustakaan
            </p>
            <h1 className="font-display text-3xl font-semibold text-paper mt-1">Book Store</h1>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="px-5 py-2.5 rounded-sm bg-brass-600 text-navy-950 text-sm font-semibold hover:bg-brass-500 transition-colors shadow-sm"
          >
            + Tambah Buku
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-xs text-paper/40 tracking-widest uppercase">
            {books.length} entri tersimpan
          </p>
        </div>

        <BookGrid books={books} onEdit={openEditForm} onDelete={openDeleteConfirm} />
      </main>

      <BookFormModal
        open={isFormOpen}
        onClose={closeForm}
        onSave={handleSaveBook}
        editingBook={editingBook}
      />

      <DeleteConfirmModal
        open={isDeleteOpen}
        onClose={closeDeleteConfirm}
        onConfirm={handleConfirmDelete}
        book={deletingBook}
      />
    </div>
  )
}
