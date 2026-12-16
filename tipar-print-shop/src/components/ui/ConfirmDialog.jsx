import Card from "./Card.jsx";
import Button from "./Button.jsx";

function ConfirmDialog({
  title,
  text,
  confirmText = "Удалить",
  error,
  onConfirm,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onCancel} className="absolute inset-0 bg-black/50" />

      <Card className="relative w-full max-w-sm p-6">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-muted">{text}</p>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

        <div className="mt-5 flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={onCancel}
            className="!py-2"
          >
            Отмена
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            className="!py-2"
          >
            {confirmText}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default ConfirmDialog;
