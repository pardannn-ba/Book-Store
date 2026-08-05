import { formatRupiah } from '../utils/formatRupiah.js'

export default function BookCard({ book, index, onEdit, onDelete }) {
  const catalogNo = String(index + 1).padStart(3, '0')

  return (
    <div className="group relative bg-paper border border-paper-line rounded-sm shadow-card hover:-translate-y-1 transition-transform duration-200">
      {/* punch hole */}
      <div className="absolute left-4 top-4 catalog-hole" />

      <div className="px-5 pt-5 pb-4">
        <div className="flex items-start justify-between pl-6">
          <span className="font-mono text-[11px] tracking-widest text-brass-700/80 uppercase">
            No. {catalogNo}
          </span>
          <span className="font-mono text-[11px] text-ink/40">{book.year}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-ink mt-2 pl-6 leading-snug">
          {book.title}
        </h3>
        <p className="font-display italic text-sm text-ink/60 pl-6 mt-0.5">{book.author}</p>

        <div className="mt-4 pt-3 pl-6 border-t border-dashed border-paper-line flex items-center justify-between">
          <span className="font-mono text-sm font-medium text-ink">
            {formatRupiah(book.price)}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(book)}
              className="text-xs font-medium px-2.5 py-1 rounded-sm border border-navy-800/20 text-navy-800 hover:bg-navy-900 hover:text-paper transition-colors"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(book)}
              className="text-xs font-medium px-2.5 py-1 rounded-sm border border-burgundy-600/30 text-burgundy-600 hover:bg-burgundy-600 hover:text-paper transition-colors"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
