import React, { useEffect, useState } from "react";
import { fetchCustomers, createCustomer, updateCustomer, deleteCustomer } from "./api";
import "./index.css";

function emptyCustomer() {
  return {
    firstName: "",
    lastName: "",
    streetName: "",
    houseNumber: "",
    apartmentNumber: "",
    postalCode: "",
    town: "",
    phoneNumber: "",
    dateOfBirth: ""
  };
}

function validateCustomer(c) {
  const errors = {};
  const isEmpty = (v) => v === null || v === undefined || String(v).trim() === "";

  if (isEmpty(c.firstName)) errors.firstName = "Required";
  if (isEmpty(c.lastName)) errors.lastName = "Required";
  if (isEmpty(c.streetName)) errors.streetName = "Required";
  if (isEmpty(c.houseNumber)) errors.houseNumber = "Required";
  if (isEmpty(c.postalCode)) errors.postalCode = "Required";
  if (isEmpty(c.town)) errors.town = "Required";

  const phone = String(c.phoneNumber ?? "").trim();
  const phoneRe = /^\+?[0-9 \-()]{7,20}$/;
  if (isEmpty(phone)) errors.phoneNumber = "Required";
  else if (!phoneRe.test(phone)) errors.phoneNumber = "Invalid phone";

  if (isEmpty(c.dateOfBirth)) errors.dateOfBirth = "Required";
  else {
    const d = new Date(c.dateOfBirth);
    if (isNaN(d.getTime())) errors.dateOfBirth = "Invalid date";
    else if (d > new Date()) errors.dateOfBirth = "Date in future";
  }

  return errors;
}

function computeAge(dobIso) {
  if (!dobIso) return "";
  const dob = new Date(dobIso);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

export default function App() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchCustomers();
      setRows(data || []);
    } catch (e) {
      console.error("Failed to load customers", e);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  function openAddModal() {
    setEditing({ ...emptyCustomer() });
    setFormErrors({});
    setModalOpen(true);
  }

  function openEditModal(row) {
    setEditing({ ...row });
    setFormErrors({});
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditing(null);
    setFormErrors({});
  }

  function onChangeField(field, value) {
    setEditing(prev => ({ ...prev, [field]: value }));
  }

  async function saveEditing() {
    const errs = validateCustomer(editing);
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    try {
      if (editing.id != null) {
        const updatedAll = await updateCustomer(editing);
        setRows(updatedAll);
      } else {
        const toCreate = { ...editing };
        const updatedAll = await createCustomer(toCreate);
        setRows(updatedAll);
      }
      closeModal();
    } catch (e) {
      console.error("Save failed", e);
      alert("Failed to save contact. See console.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(row) {
    if (!window.confirm("Delete this contact?")) return;
    setSaving(true);
    try {
      if (row.id != null) {
        const updatedAll = await deleteCustomer(row.id);
        setRows(updatedAll);
      } else {
        setRows(prev => prev.filter(r => r !== row));
      }
    } catch (e) {
      console.error("Delete failed", e);
      alert("Failed to delete contact. See console.");
    } finally {
      setSaving(false);
    }
  }

  const visibleRows = rows.filter(r => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    const name = `${r.firstName ?? ""} ${r.lastName ?? ""}`.toLowerCase();
    return (
      name.includes(q) ||
      (r.phoneNumber ?? "").toLowerCase().includes(q) ||
      (r.town ?? "").toLowerCase().includes(q) ||
      (r.postalCode ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex min-h-screen flex-col w-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="w-screen px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 text-[var(--primary-color)]">
                <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.214-1.001-.58-1.372l-4.5-4.5a1.125 1.125 0 00-1.591 0L10.39 16.23a.75.75 0 01-1.06 0l-2.872-2.872a.75.75 0 010-1.06l3.172-3.172a1.125 1.125 0 000-1.591l-4.5-4.5A2.25 2.25 0 006.75 2.25H5.25A2.25 2.25 0 003 4.5v2.25z"></path>
                </svg>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">Contact Manager</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"> search </span>
                <input
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-80 rounded-md border-gray-300 bg-gray-100 py-2 pl-10 pr-4 text-sm focus:border-[var(--primary-color)] focus:bg-white focus:ring-[var(--primary-color)]"
                  placeholder="Search contacts"
                  type="text"
                />
              </div>

              <button
                onClick={openAddModal}
                className="flex items-center justify-center gap-2 rounded-md bg-[var(--primary-color)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600"
              >
                <span className="material-symbols-outlined"> add </span>
                <span>Add Contact</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main full-width content */}
      <main className="flex-1">
        <div className="w-screen px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">Customer List</h2>
          </div>

          <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">First</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Last</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Street</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">House</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Apt</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Postal</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Town</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Phone</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">DOB</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Age</th>
                    <th className="relative px-4 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 bg-white text-sm text-[var(--text-secondary)]">
                  {loading ? (
                    <tr><td colSpan="11" className="px-6 py-8 text-center text-sm text-gray-500">Loading...</td></tr>
                  ) : visibleRows.length === 0 ? (
                    <tr><td colSpan="11" className="px-6 py-8 text-center text-sm text-gray-500">No contacts found.</td></tr>
                  ) : visibleRows.map((r, idx) => (
                    <tr key={r.id ?? idx} className={idx % 2 === 0 ? "" : "bg-gray-50/50"}>
                      <td className="whitespace-nowrap px-4 py-4 text-[var(--text-primary)]">{r.firstName ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-[var(--text-primary)]">{r.lastName ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.streetName ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.houseNumber ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.apartmentNumber ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.postalCode ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.town ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.phoneNumber ?? <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{r.dateOfBirth ? String(r.dateOfBirth).split("T")[0] : <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4">{computeAge(r.dateOfBirth) !== "" ? `${computeAge(r.dateOfBirth)} yrs` : <span className="text-gray-400">—</span>}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-4">
                          <button onClick={() => openEditModal(r)} className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                            <span className="material-symbols-outlined text-base"> edit </span>
                            <span>Edit</span>
                          </button>
                          <button onClick={() => handleDelete(r)} className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-red-600">
                            <span className="material-symbols-outlined text-base"> delete </span>
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="mx-auto w-full max-w-2xl rounded bg-white p-6">
            <h3 className="text-lg font-semibold mb-4">{editing?.id ? "Edit Contact" : "Add Contact"}</h3>

            <div className="grid grid-cols-2 gap-3">
              <input placeholder="First name" value={editing.firstName ?? ""} onChange={e => onChangeField("firstName", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.firstName ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
              <input placeholder="Last name" value={editing.lastName ?? ""} onChange={e => onChangeField("lastName", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.lastName ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
              <input placeholder="Street" value={editing.streetName ?? ""} onChange={e => onChangeField("streetName", e.target.value)} className={`col-span-2 px-3 py-2 border rounded ${formErrors.streetName ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
              <input placeholder="House number" value={editing.houseNumber ?? ""} onChange={e => onChangeField("houseNumber", e.target.value)} className={`px-3 py-2 border rounded ${formErrors.houseNumber ? "border-red-500 bg-red-50" : "border-gray-200"}`} />
              <input placeholder="Apartment" value={editing.apartmentNumber ?? ""} onChange={e => onChangeField("apartmentNumber", e.target.value)} className="px-3 py-2 border rounded border-gray-200" />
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
              {formErrors.postalCode && <div>{formErrors.postalCode}</div>}
              {formErrors.town && <div>{formErrors.town}</div>}
              {formErrors.phoneNumber && <div>{formErrors.phoneNumber}</div>}
              {formErrors.dateOfBirth && <div>{formErrors.dateOfBirth}</div>}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeModal} className="px-4 py-2 rounded border border-gray-200 text-sm">Cancel</button>
              <button onClick={saveEditing} disabled={saving} className="px-4 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700">
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
