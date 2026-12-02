import ConfirmModal from './ConfirmModal'

function DeleteNewsModal({ open, newsTitle, isDeleting = false, onCancel, onConfirm }) {
  return (
    <ConfirmModal
      open={open}
      target={newsTitle ? `"berita ${newsTitle}"` : null}
      title="Hapus Berita?"
      description="Apakah Anda yakin ingin menghapus"
      warning="Data berita dan gambar terkait akan dihapus secara permanen dan tidak dapat dikembalikan."
      confirmLabel="Hapus Berita"
      deletingLabel="Menghapus..."
      isProcessing={isDeleting}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  )
}

export default DeleteNewsModal
