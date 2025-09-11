import React, { type JSX } from "react";
import type { Customer } from "../forms/emptyCustomer";

type FormErrors = {
  firstName?: string;
  lastName?: string;
  streetName?: string;
  houseNumber?: string;
  apartmentNumber?: string;
  postalCode?: string;
  town?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  [key: string]: string | undefined;
};

type ContactModalProps = {
  open: boolean;
  editing?: Customer | null;
  formErrors: FormErrors;
  onChangeField: (field: keyof Omit<Customer, "id">, value: string) => void;
  onCancel: () => void;
  onSave: () => void;
  saving: boolean;
  hasChanges: boolean;
};

export default function ContactModal({
  open,
  editing,
  formErrors,
  onChangeField,
  onCancel,
  onSave,
  saving,
  hasChanges,
}: ContactModalProps): JSX.Element | null {
  if (!open) return null;

  const actionable = Boolean(hasChanges && !saving);
  const disabledStyle: React.CSSProperties = {
    opacity: 0.5,
    cursor: "not-allowed",
    pointerEvents: "auto",
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          title="Close"
          className="absolute right-4 top-4 w-7 aspect-square inline-flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 p-0 box-border min-w-0 overflow-hidden"
        >
          <span className="sr-only">Close</span>
          <span
            className="material-symbols-outlined text-[14px] leading-none block m-0"
            aria-hidden="true"
          >
            close
          </span>
        </button>

        <h3 className="text-lg font-semibold mb-4">
          {editing?.id ? "Edit Contact" : "Add Contact"}
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <input
            placeholder="First name"
            value={editing?.firstName ?? ""}
            onChange={(e) => onChangeField("firstName", e.target.value)}
            className={`input ${formErrors.firstName ? "input-error" : ""}`}
          />
          <input
            placeholder="Last name"
            value={editing?.lastName ?? ""}
            onChange={(e) => onChangeField("lastName", e.target.value)}
            className={`input ${formErrors.lastName ? "input-error" : ""}`}
          />
          <input
            placeholder="Street"
            value={editing?.streetName ?? ""}
            onChange={(e) => onChangeField("streetName", e.target.value)}
            className={`col-span-2 input ${formErrors.streetName ? "input-error" : ""}`}
          />
          <input
            placeholder="House number"
            value={editing?.houseNumber ?? ""}
            onChange={(e) => onChangeField("houseNumber", e.target.value)}
            className={`input ${formErrors.houseNumber ? "input-error" : ""}`}
          />
          <input
            placeholder="Apartment"
            value={editing?.apartmentNumber ?? ""}
            onChange={(e) => onChangeField("apartmentNumber", e.target.value)}
            className={`input ${formErrors.apartmentNumber ? "input-error" : ""}`}
          />
          <input
            placeholder="Postal code"
            value={editing?.postalCode ?? ""}
            onChange={(e) => onChangeField("postalCode", e.target.value)}
            className={`input ${formErrors.postalCode ? "input-error" : ""}`}
          />
          <input
            placeholder="Town"
            value={editing?.town ?? ""}
            onChange={(e) => onChangeField("town", e.target.value)}
            className={`input ${formErrors.town ? "input-error" : ""}`}
          />
        <input
            placeholder="Phone"
            value={editing?.phoneNumber ?? ""}
            onChange={(e) => onChangeField("phoneNumber", e.target.value)}
            className={`input ${formErrors.phoneNumber ? "input-error" : ""}`}
          />
          <input
            type="date"
            placeholder="DOB"
            value={editing?.dateOfBirth ? String(editing.dateOfBirth).split("T")[0] : ""}
            onChange={(e) => onChangeField("dateOfBirth", e.target.value)}
            className={`input ${formErrors.dateOfBirth ? "input-error" : ""}`}
          />
        </div>

        <div className="mt-3 text-sm text-red-600">
          {formErrors.firstName && <div>{formErrors.firstName}</div>}
          {formErrors.lastName && <div>{formErrors.lastName}</div>}
          {formErrors.streetName && <div>{formErrors.streetName}</div>}
          {formErrors.houseNumber && <div>{formErrors.houseNumber}</div>}
          {formErrors.apartmentNumber && <div>{formErrors.apartmentNumber}</div>}
          {formErrors.postalCode && <div>{formErrors.postalCode}</div>}
          {formErrors.town && <div>{formErrors.town}</div>}
          {formErrors.phoneNumber && <div>{formErrors.phoneNumber}</div>}
          {formErrors.dateOfBirth && <div>{formErrors.dateOfBirth}</div>}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={(e) => {
              if (!actionable) {
                e.preventDefault();
                return;
              }
              onCancel();
            }}
            aria-disabled={!actionable}
            tabIndex={actionable ? 0 : -1}
            className={`btn-cancel ${!actionable ? "btn-disabled" : ""}`}
            style={!actionable ? disabledStyle : undefined}
          >
            Cancel
          </button>
          <button
            onClick={(e) => {
              if (!actionable) {
                e.preventDefault();
                return;
              }
              onSave();
            }}
            aria-disabled={!actionable}
            tabIndex={actionable ? 0 : -1}
            className={`btn-save ${!actionable ? "btn-disabled" : ""}`}
            style={!actionable ? disabledStyle : undefined}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
