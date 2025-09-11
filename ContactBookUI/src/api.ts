import axios from "axios";
import type { Customer } from "./forms/emptyCustomer";

export interface BatchPayload {
  Added: Customer[];
  Updated: Customer[];
  DeletedIds: Array<string | number>;
}

const API_BASE = (import.meta.env.VITE_API_BASE ?? "http://localhost:5122") as string;

export async function fetchCustomers(): Promise<Customer[]> {
  const r = await axios.get<Customer[]>(`${API_BASE}/api/customers`);
  return r.data;
}

export async function applyBatch(batch: BatchPayload): Promise<any> {
  const r = await axios.post<any>(`${API_BASE}/api/customers/batch`, batch);
  return r.data;
}

export async function createCustomer(customer: Customer): Promise<any> {
  const payload: BatchPayload = { Added: [customer], Updated: [], DeletedIds: [] };
  return applyBatch(payload);
}

export async function updateCustomer(customer: Customer): Promise<any> {
  const payload: BatchPayload = { Added: [], Updated: [customer], DeletedIds: [] };
  return applyBatch(payload);
}

export async function deleteCustomer(id: string | number): Promise<any> {
  const payload: BatchPayload = { Added: [], Updated: [], DeletedIds: [id] };
  return applyBatch(payload);
}