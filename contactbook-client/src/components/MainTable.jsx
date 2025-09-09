import React from "react";

import { computeAge } from "../utils/computeAge";

export default function MainTable({ rows, loading, onEdit, onDelete }) {
    return (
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
                        ) : rows.length === 0 ? (
                            <tr><td colSpan="11" className="px-6 py-8 text-center text-sm text-gray-500">No contacts found.</td></tr>
                        ) : rows.map((r, idx) => (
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
                                        <button onClick={() => onEdit(r)} className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                                            <span className="material-symbols-outlined text-base"> edit </span>
                                            <span>Edit</span>
                                        </button>
                                        <button onClick={() => onDelete(r)} className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-red-600">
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
    );
}
