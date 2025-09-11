import React, { type JSX } from "react";
import type { Customer } from "../forms/emptyCustomer";

type TilesGridProps = {
  rows?: Customer[];
  loading?: boolean;
  onEdit?: (c: Customer) => void;
  onDelete?: (c: Customer) => void;
};

export default function TilesGrid({
  rows = [],
  loading = false,
  onEdit = () => {},
  onDelete = () => {},
}: TilesGridProps): JSX.Element {
  return (
    <div className="mx-auto max-w-7xl">
      {loading ? (
        <div className="px-6 py-8 text-center text-sm text-gray-500">Loading...</div>
      ) : rows.length === 0 ? (
        <div className="px-6 py-8 text-center text-sm text-gray-500">No contacts found.</div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-8">
          {rows.map((r, idx) => (
            <article
              key={r.id ?? idx}
              className="group cursor-pointer relative rounded-xl bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
              onClick={() => onEdit?.(r)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onEdit?.(r);
              }}
            >
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <button
                  type="button"
                  className="action-btn delete"
                  title="Delete contact"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(r);
                  }}
                  aria-label={`Delete ${r.firstName ?? ""} ${r.lastName ?? ""}`}
                >
                  <span className="material-symbols-outlined" aria-hidden>
                    delete
                  </span>
                </button>
              </div>

              <div className="flex flex-col">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {`${r.firstName ?? "—"} ${r.lastName ?? ""}`.trim() || <span className="muted">—</span>}
                </h3>
                <p className="muted text-sm mt-1">{r.phoneNumber ?? <span className="muted">—</span>}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
