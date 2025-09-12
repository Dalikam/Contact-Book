import { useEffect, useState, type JSX } from "react";
import { fetchCustomers, createCustomer, updateCustomer, deleteCustomer } from "./api";
import { emptyCustomer, type Customer } from "./forms/emptyCustomer";
import { validateCustomer } from "./utils/validators/validateCustomer";
import "./index.css";
import "./styles/uiClasses.css";
import Header from "./components/Header";
import MainTable from "./components/MainTable";
import TilesGrid from "./components/TilesGrid";
import ContactModal from "./components/ContactModal";
import ConfirmDialog from "./components/ConfirmDialog";
import { sortCustomers } from "./utils/sortCustomers";

type FormErrors = Record<string, string>;

export default function App(): JSX.Element {
  const [rows, setRows] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [originalEditing, setOriginalEditing] = useState<Customer | null>(null);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState<boolean>(false);
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const [confirmRow, setConfirmRow] = useState<Customer | null>(null);
  const [confirming, setConfirming] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchCustomers();
      setRows(sortCustomers((data ?? []) as Customer[]));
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

  function openEditModal(row: Customer) {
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

  function cancelEditing() {
    setModalOpen(false);
    setEditing(null);
    setFormErrors({});
    setOriginalEditing(null);
  }

  function onChangeField(field: keyof Omit<Customer, "id">, value: string) {
    setEditing((prev) => (prev ? { ...prev, [field]: value } : prev));
  }

  const hasChanges = Boolean(
    editing && originalEditing && JSON.stringify(editing) !== JSON.stringify(originalEditing)
  );

  async function saveEditing() {
    if (!editing) return;
    const errs = validateCustomer(editing as Record<string, any>);
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    try {
      if (editing.id != null) {
        const updatedAll = (await updateCustomer(editing)) as Customer[];
        setRows(sortCustomers(updatedAll));
      } else {
        const toCreate = { ...editing };
        const updatedAll = (await createCustomer(toCreate)) as Customer[];
        setRows(sortCustomers(updatedAll));
      }
      closeModal();
    } catch (e) {
      console.error("Save failed", e);
      alert("Failed to save contact. See console.");
    } finally {
      setSaving(false);
    }
  }

  function handleDelete(row: Customer) {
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
        const updatedAll = (await deleteCustomer(confirmRow.id)) as Customer[];
        setRows(sortCustomers(updatedAll));
      } else {
        setRows((prev) => sortCustomers(prev.filter((r) => r !== confirmRow)));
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

  const visibleRows = rows.filter((r) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    const name = `${r.firstName ?? ""} ${r.lastName ?? ""}`.toLowerCase();
    return (
      name.includes(q) ||
      ((r.phoneNumber ?? "") as string).toLowerCase().includes(q) ||
      ((r.town ?? "") as string).toLowerCase().includes(q) ||
      ((r.postalCode ?? "") as string).toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex min-h-screen flex-col w-screen overflow-visible">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddClick={openAddModal}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </div>

      <main className="flex-1 pt-16">
        <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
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
