import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
  title,
  message = "This can't be undone.",
  confirmLabel = "Delete",
  loading,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="-mt-3 mb-6 text-sm text-muted">{message}</p>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" onClick={onCancel}>Cancel</Button>
        <Button type="button" variant="danger" loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}