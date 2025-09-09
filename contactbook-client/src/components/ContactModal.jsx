import React from "react";

export default function ContactModal({ open, editing, formErrors, onChangeField, onClose, onSave, saving }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="mx-auto w-full max-w-2xl rounded bg-white p-6">
                <h3 className="text-lg font-semibold mb-4">{editing?.id ? "Edit Contact" : "Add Contact"}</h3>

                <div className="grid grid-cols-2 gap-3">
                    <input placeholder="First name" value={editing.firstName ?? ""} onChange={e => onChangeField("firstName", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.firstName ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="Last name" value={editing.lastName ?? ""} onChange={e => onChangeField("lastName", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.lastName ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="Street" value={editing.streetName ?? ""} onChange={e => onChangeField("streetName", e.target.value)} className={`col-span-2 px-3 py-2 border rounded ${formErrors.streetName ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="House number" value={editing.houseNumber ?? ""} onChange={e => onChangeField("houseNumber", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.houseNumber ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="Apartment" value={editing.apartmentNumber ?? ""} onChange={e => onChangeField("apartmentNumber", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.apartmentNumber ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="Postal code" value={editing.postalCode ?? ""} onChange={e => onChangeField("postalCode", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.postalCode ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="Town" value={editing.town ?? ""} onChange={e => onChangeField("town", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.town ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input placeholder="Phone" value={editing.phoneNumber ?? ""} onChange={e => onChangeField("phoneNumber", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.phoneNumber ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
                    <input type="date" placeholder="DOB" value={editing.dateOfBirth ? String(editing.dateOfBirth).split("T")[0] : ""} onChange={e => onChangeField("dateOfBirth", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.dateOfBirth ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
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
                    <button onClick={onClose} className="px-4 py-2 rounded border border-gray-200 text-sm">Cancel</button>
                    <button onClick={onSave} disabled={saving} className="px-4 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700">
                        {saving ? "Saving..." : "Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}
