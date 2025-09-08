import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5122";

export async function fetchCustomers() {
  const r = await axios.get(`${API_BASE}/api/customers`);
  return r.data;
}

export async function applyBatch(batch) {
  const r = await axios.post(`${API_BASE}/api/customers/batch`, batch);
  return r.data;
}

export async function createCustomer(customer) {
  const payload = { Added: [customer], Updated: [], DeletedIds: [] };
  return applyBatch(payload);
}

export async function updateCustomer(customer) {
  const payload = { Added: [], Updated: [customer], DeletedIds: [] };
  return applyBatch(payload);
}

export async function deleteCustomer(id) {
  const payload = { Added: [], Updated: [], DeletedIds: [id] };
  return applyBatch(payload);
}
