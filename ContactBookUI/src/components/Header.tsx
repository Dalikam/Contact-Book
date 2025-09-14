import { type JSX } from "react";
import ViewToggle from "./ViewToggle";

type ViewMode = "table" | "grid";

type HeaderProps = {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onAddClick: () => void;
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
};

export default function Header({
  searchTerm,
  setSearchTerm,
  onAddClick,
  viewMode,
  setViewMode,
}: HeaderProps): JSX.Element {
  return (
    <header className="header">
      <div className="header-inner" role="banner">
        <div className="flex h-16 items-center justify-between">
          <div className="brand">
            <h1 className="text-xl font-bold tracking-tight primary-text">Contact Book</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative min-w-0">
              <span className="material-symbols-outlined absolute left-3 top-8 -translate-y-1/2 text-gray-400"> search </span>
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                placeholder="Search contacts"
                type="text"
              />
            </div>

            <div className="flex items-center gap-2">
              <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />
            </div>

            <button onClick={onAddClick} className="btn-primary">
              <span className="material-symbols-outlined"> add </span>
              <span>Add Contact</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
