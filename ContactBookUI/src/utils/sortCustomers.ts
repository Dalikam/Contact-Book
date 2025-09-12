import type { Customer } from "../forms/emptyCustomer";

export function sortCustomers(list: Customer[] | null | undefined): Customer[] {
  if (!list) return [];
  return [...list].sort((a, b) => {
    const aLast = (a.lastName ?? "").trim();
    const bLast = (b.lastName ?? "").trim();
    const lastCompare = aLast.localeCompare(bLast, undefined, { sensitivity: "base", numeric: true });
    if (lastCompare !== 0) return lastCompare;
    const aFirst = (a.firstName ?? "").trim();
    const bFirst = (b.firstName ?? "").trim();
    return aFirst.localeCompare(bFirst, undefined, { sensitivity: "base", numeric: true });
  });
}