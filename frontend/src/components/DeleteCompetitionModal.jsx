import ConfirmModal from './ConfirmModal'

export default function DeleteCompetitionModal({ open, competitionName, isDeleting, onCancel, onConfirm }) {
  return <ConfirmModal
    open={open}
    target={competitionName ? `"lomba ${competitionName}"` : null}
    title="Hapus Lomba?"
    description="Apakah Anda yakin ingin menghapus"
    warning="Data lomba dan file Juknis akan dihapus secara permanen."
    confirmLabel="Hapus Lomba"
    deletingLabel="Menghapus..."
    isProcessing={isDeleting}
    onCancel={onCancel}
    onConfirm={onConfirm}
  />
}
