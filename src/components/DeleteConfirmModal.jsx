import Modal from './Modal.jsx'

export default function DeleteConfirmModal({ open, onClose, onConfirm, book }) {
  if (!book) return null

  return (
    <Modal open={open} onClose={onClose}>
      <div className="bg-paper rounded-sm shadow-card border border-paper-line overflow-hidden">
        <div className="bg-burgundy-700 px-6 py-4">
          <p className="font-mono text-[11px] tracking-widest text-paper/70 uppercase">
            Konfirmasi
          </p>
          <h2 className="font-display text-xl text-paper mt-0.5">Hapus Buku</h2>
        </div>

        <div className="px-6 py-6">
          <p className="text-sm text-ink/80 leading-relaxed">
            Apakah kamu yakin ingin menghapus buku{' '}
            <span className="font-display font-semibold text-ink">“{book.title}”</span>?
            Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>

        <div className="px-6 pb-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-ink/70 hover:text-ink transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2 text-sm font-semibold rounded-sm bg-burgundy-600 text-paper hover:bg-burgundy-700 transition-colors shadow-sm"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </Modal>
  )
}
