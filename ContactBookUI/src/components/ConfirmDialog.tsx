import React, { type JSX } from "react";

type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  message?: React.ReactNode;
  confirming?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmDialog({
  open,
  title = "",
  message,
  confirming = false,
  onCancel,
  onConfirm,
}: ConfirmDialogProps): JSX.Element | null {
  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title || "Confirm"}
    >
      <div className="modal" role="document">
        {title ? <h3 className="text-lg font-semibold mb-4">{title}</h3> : null}
        <div className="mb-4 text-sm text-[var(--text-primary)]">{message}</div>

        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="btn-cancel">
            Cancel
          </button>
          <button onClick={onConfirm} disabled={confirming} className="btn-save">
            {confirming ? "Deleting..." : "OK"}
          </button>
        </div>
      </div>
    </div>
  );
}
