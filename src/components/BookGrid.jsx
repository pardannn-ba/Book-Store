import BookCard from './BookCard.jsx'

export default function BookGrid({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="border border-dashed border-paper-line/40 rounded-sm py-20 text-center">
        <p className="font-display text-lg text-paper/70">Laci katalog masih kosong</p>
        <p className="text-sm text-paper/40 mt-1">
          Klik “+ Tambah Buku” untuk menambahkan entri pertama.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {books.map((book, index) => (
        <BookCard key={book.id} book={book} index={index} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
