import React, { type JSX } from "react";
import type { Customer } from "../forms/emptyCustomer";
import ContactRow from "./ContactRow";

type MainTableProps = {
  rows: Customer[];
  loading: boolean;
  onEdit: (c: Customer) => void;
  onDelete: (c: Customer) => void;
};

export default function MainTable({ rows, loading, onEdit, onDelete }: MainTableProps): JSX.Element {
  return (
    <div className="table-wrapper">
      <div className="table-scroll">
        <table className="table">
          <thead className="table-head">
            <tr>
              <th className="th-cell">First</th>
              <th className="th-cell">Last</th>
              <th className="th-cell">Street</th>
              <th className="th-cell">House</th>
              <th className="th-cell">Apt</th>
              <th className="th-cell">Postal</th>
              <th className="th-cell">Town</th>
              <th className="th-cell">Phone</th>
              <th className="th-cell">DOB</th>
              <th className="th-cell">Age</th>
              <th className="relative px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white text-sm muted">
            {loading ? (
              <tr>
                <td colSpan={11} className="px-6 py-8 text-center text-sm text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-6 py-8 text-center text-sm text-gray-500">
                  No contacts found.
                </td>
              </tr>
            ) : (
              rows.map((r, idx) => (
                <ContactRow key={r.id ?? idx} row={r} idx={idx} onEdit={onEdit} onDelete={onDelete} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
