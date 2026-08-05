// Mengubah angka menjadi format Rupiah, contoh: 85000 -> "Rp 85.000"
export function formatRupiah(value) {
  const number = Number(value) || 0
  return `Rp ${number.toLocaleString('id-ID')}`
}
