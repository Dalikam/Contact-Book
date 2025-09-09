import React from "react";

export default function ContactModal({ open, editing, formErrors, onChangeField, onClose, onSave, saving }) {
    if (!open) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3 className="text-lg font-semibold mb-4">{editing?.id ? "Edit Contact" : "Add Contact"}</h3>

                <div className="grid grid-cols-2 gap-3">
                    <input placeholder="First name" value={editing.firstName ?? ""} onChange={e => onChangeField("firstName", e.target.value)} className={`input ${formErrors.firstName ? "input-error" : ""}`} />
                    <input placeholder="Last name" value={editing.lastName ?? ""} onChange={e => onChangeField("lastName", e.target.value)} className={`input ${formErrors.lastName ? "input-error" : ""}`} />
                    <input placeholder="Street" value={editing.streetName ?? ""} onChange={e => onChangeField("streetName", e.target.value)} className={`col-span-2 input ${formErrors.streetName ? "input-error" : ""}`} />
                    <input placeholder="House number" value={editing.houseNumber ?? ""} onChange={e => onChangeField("houseNumber", e.target.value)} className={`input ${formErrors.houseNumber ? "input-error" : ""}`} />
                    <input placeholder="Apartment" value={editing.apartmentNumber ?? ""} onChange={e => onChangeField("apartmentNumber", e.target.value)} className={`input ${formErrors.apartmentNumber ? "input-error" : ""}`} />
                    <input placeholder="Postal code" value={editing.postalCode ?? ""} onChange={e => onChangeField("postalCode", e.target.value)} className={`input ${formErrors.postalCode ? "input-error" : ""}`} />
                    <input placeholder="Town" value={editing.town ?? ""} onChange={e => onChangeField("town", e.target.value)} className={`input ${formErrors.town ? "input-error" : ""}`} />
                    <input placeholder="Phone" value={editing.phoneNumber ?? ""} onChange={e => onChangeField("phoneNumber", e.target.value)} className={`input ${formErrors.phoneNumber ? "input-error" : ""}`} />
                    <input type="date" placeholder="DOB" value={editing.dateOfBirth ? String(editing.dateOfBirth).split("T")[0] : ""} onChange={e => onChangeField("dateOfBirth", e.target.value)} className={`input ${formErrors.dateOfBirth ? "input-error" : ""}`} />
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
                    <button onClick={onClose} className="btn-cancel">Cancel</button>
                    <button onClick={onSave} disabled={saving} className="btn-save">
                        {saving ? "Saving..." : "Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}
