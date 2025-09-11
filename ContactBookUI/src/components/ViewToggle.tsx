import { type JSX } from "react";

type ViewMode = "table" | "grid";

type ViewToggleProps = {
  viewMode: ViewMode;
  setViewMode?: (m: ViewMode) => void;
};

export default function ViewToggle({ viewMode, setViewMode }: ViewToggleProps): JSX.Element | null {
  if (!setViewMode) return null;

  const isTable = viewMode === "table";
  const toggle = () => setViewMode(isTable ? "grid" : "table");

  return (
    <button
      type="button"
      onClick={toggle}
      className="w-10 h-10 flex items-center justify-center rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 action-btn"
      title={isTable ? "Switch to tile view" : "Switch to table view"}
      aria-pressed={isTable}
      aria-label={isTable ? "Switch to tile view" : "Switch to table view"}
    >
      <span className="material-symbols-outlined transition-transform duration-150">
        {isTable ? "grid_view" : "table_rows"}
      </span>

      <span className="sr-only">{isTable ? "Switch to tile view" : "Switch to table view"}</span>
    </button>
  );
}
