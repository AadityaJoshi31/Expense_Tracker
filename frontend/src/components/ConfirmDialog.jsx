import Modal from "./Modal";
import Button from "./Button";
import { AlertTriangleIcon } from "./Icons";

export default function ConfirmDialog({
  title,
  message = "This can't be undone.",
  confirmLabel = "Delete",
  large = false,
  loading,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal label={title} onClose={onCancel} width={large ? "max-w-sm" : "max-w-xs"}>
      <div className="flex flex-col items-center px-8 pb-6 pt-8 text-center">
        <span className="text-danger">
          <AlertTriangleIcon size={large ? 44 : 30} filled={large} />
        </span>
        <h2 className="mt-3 text-xl font-semibold">{title}</h2>
        <p className="mt-3 text-sm text-ink">{message}</p>
      </div>
      <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-4">
        <Button type="button" compact onClick={onCancel}>Cancel</Button>
        <Button type="button" compact variant="danger" loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}