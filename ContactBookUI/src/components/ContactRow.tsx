import React, { type JSX } from "react";
import type { Customer } from "../forms/emptyCustomer";
import { computeAge } from "../utils/computeAge";

type ContactRowProps = {
  row: Customer;
  idx: number;
  onEdit: (c: Customer) => void;
  onDelete: (c: Customer) => void;
};

export default function ContactRow({ row, idx, onEdit, onDelete }: ContactRowProps): JSX.Element {
  return (
    <tr className={idx % 2 === 0 ? "" : "bg-gray-50/50"}>
      <td className="table-cell primary-text">{row.firstName ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell primary-text">{row.lastName ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.streetName ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.houseNumber ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.apartmentNumber ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.postalCode ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.town ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.phoneNumber ?? <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">{row.dateOfBirth ? String(row.dateOfBirth).split("T")[0] : <span className="text-gray-400">—</span>}</td>
      <td className="table-cell">
        {computeAge(row.dateOfBirth) !== "" ? `${computeAge(row.dateOfBirth)} yrs` : <span className="text-gray-400">—</span>}
      </td>
      <td className="table-cell text-right text-sm font-medium">
        <div className="flex items-center justify-end gap-4">
          <button onClick={() => onEdit(row)} className="action-btn">
            <span className="material-symbols-outlined text-base"> edit </span>
            <span>Edit</span>
          </button>
          <button onClick={() => onDelete(row)} className="action-btn delete">
            <span className="material-symbols-outlined text-base"> delete </span>
            <span>Delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
}
