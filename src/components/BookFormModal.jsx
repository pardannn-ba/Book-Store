import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'

const emptyForm = { title: '', author: '', year: '', price: '' }

export default function BookFormModal({ open, onClose, onSave, editingBook }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) {
      setForm(
        editingBook
          ? {
              title: editingBook.title,
              author: editingBook.author,
              year: editingBook.year,
              price: editingBook.price,
            }
          : emptyForm
      )
      setErrors({})
    }
  }, [open, editingBook])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const validate = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Judul wajib diisi'
    if (!form.author.trim()) next.author = 'Penulis wajib diisi'
    if (!form.year || Number(form.year) <= 0) next.year = 'Tahun tidak valid'
    if (!form.price || Number(form.price) <= 0) next.price = 'Harga tidak valid'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave({
      id: editingBook ? editingBook.id : Date.now(),
      title: form.title.trim(),
      author: form.author.trim(),
      year: Number(form.year),
      price: Number(form.price),
    })
  }

  return (
    <Modal open={open} onClose={onClose}>
      <form
        onSubmit={handleSubmit}
        className="relative bg-paper rounded-sm shadow-card border border-paper-line overflow-hidden"
      >
        {/* catalog tab header */}
        <div className="bg-navy-900 px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-brass-400 uppercase">
              {editingBook ? 'Perbarui Katalog' : 'Entri Baru'}
            </p>
            <h2 className="font-display text-xl text-paper mt-0.5">
              {editingBook ? 'Edit Buku' : 'Tambah Buku'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-paper/50 hover:text-paper transition-colors text-xl leading-none"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-6 space-y-4">
          <Field label="Judul Buku" error={errors.title}>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder="Laskar Pelangi"
              className="field-input"
            />
          </Field>

          <Field label="Penulis" error={errors.author}>
            <input
              type="text"
              value={form.author}
              onChange={handleChange('author')}
              placeholder="Andrea Hirata"
              className="field-input"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Tahun Terbit" error={errors.year}>
              <input
                type="number"
                value={form.year}
                onChange={handleChange('year')}
                placeholder="2005"
                className="field-input"
              />
            </Field>

            <Field label="Harga (Rp)" error={errors.price}>
              <input
                type="number"
                value={form.price}
                onChange={handleChange('price')}
                placeholder="85000"
                className="field-input"
              />
            </Field>
          </div>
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
            type="submit"
            className="px-5 py-2 text-sm font-semibold rounded-sm bg-brass-600 text-navy-950 hover:bg-brass-500 transition-colors shadow-sm"
          >
            {editingBook ? 'Simpan Perubahan' : 'Tambah Buku'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="block font-mono text-[11px] tracking-widest uppercase text-ink/60 mb-1.5">
        {label}
      </span>
      {children}
      {error && <span className="block text-xs text-burgundy-600 mt-1">{error}</span>}
    </label>
  )
}
