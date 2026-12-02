import ConfirmModal from './ConfirmModal'

function DeleteProposalModal({ open, proposalTitle, isDeleting = false, onCancel, onConfirm }) {
  return (
    <ConfirmModal
      open={open}
      target={proposalTitle ? `"proposal ${proposalTitle}"` : null}
      title="Hapus Proposal?"
      description="Apakah Anda yakin ingin menghapus"
      warning="Data proposal dan file PDF terkait akan dihapus secara permanen dan tidak dapat dikembalikan."
      confirmLabel="Hapus Proposal"
      deletingLabel="Menghapus..."
      isProcessing={isDeleting}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  )
}

export default DeleteProposalModal
