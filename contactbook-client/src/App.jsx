import React, { useEffect, useState } from "react";
import { fetchCustomers, createCustomer, updateCustomer, deleteCustomer } from "./api";
import { emptyCustomer } from "./forms/emptyCustomer";
import { validateCustomer } from "./utils/validators/validateCustomer";
import "./index.css";
import "./styles/uiClasses.css";
import Header from "./components/Header";
import MainTable from "./components/MainTable";
import TilesGrid from "./components/TilesGrid";
import ContactModal from "./components/ContactModal";
import ConfirmDialog from "./components/ConfirmDialog"

export default function App() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [originalEditing, setOriginalEditing] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmRow, setConfirmRow] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [viewMode, setViewMode] = useState("table");

  useEffect(() => {
    load();
  }, []);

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
    const empty = { ...emptyCustomer() };
    setOriginalEditing({ ...empty });
    setEditing(empty);
    setFormErrors({});
    setModalOpen(true);
  }

  function openEditModal(row) {
    setOriginalEditing({ ...row });
    setEditing({ ...row });
    setFormErrors({});
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditing(null);
    setFormErrors({});
    setOriginalEditing(null);
  }

  async function cancelEditing() {
    setModalOpen(false);
    setEditing(null);
    setFormErrors({});
    setOriginalEditing(null);
    await load();
  }

  function onChangeField(field, value) {
    setEditing(prev => ({ ...prev, [field]: value }));
  }

  const hasChanges = Boolean(editing && originalEditing && JSON.stringify(editing) !== JSON.stringify(originalEditing));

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

  function handleDelete(row) {
    setConfirmRow(row);
    setConfirmOpen(true);
  }

  async function deleteConfirmed() {
    if (!confirmRow) {
      setConfirmOpen(false);
      return;
    }
    setConfirming(true);
    try {
      if (confirmRow.id != null) {
        const updatedAll = await deleteCustomer(confirmRow.id);
        setRows(updatedAll);
      } else {
        setRows(prev => prev.filter(r => r !== confirmRow));
      }
    } catch (e) {
      console.error("Delete failed", e);
      alert("Failed to delete contact. See console.");
    } finally {
      setConfirming(false);
      setConfirmOpen(false);
      setConfirmRow(null);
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
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onAddClick={openAddModal}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />
      <main className="flex-1">
        <div className="w-screen px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">Customer List</h2>
          </div>

          {viewMode === "table" ? (
            <MainTable rows={visibleRows} loading={loading} onEdit={openEditModal} onDelete={handleDelete} />
          ) : (
            <TilesGrid rows={visibleRows} loading={loading} onEdit={openEditModal} onDelete={handleDelete} />
          )}
        </div>
      </main>
      <ContactModal
        open={modalOpen}
        editing={editing}
        formErrors={formErrors}
        onChangeField={onChangeField}
        onCancel={cancelEditing}
        onSave={saveEditing}
        saving={saving}
        hasChanges={hasChanges}
      />
      <ConfirmDialog
        open={confirmOpen}
        title="Delete contact"
        message="Are you sure you want to delete this contact?"
        confirming={confirming}
        onCancel={() => {
          setConfirmOpen(false);
          setConfirmRow(null);
        }}
        onConfirm={deleteConfirmed}
      />
    </div>
  );
}
