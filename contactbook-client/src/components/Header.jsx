import React from "react";

export default function Header({ searchTerm, setSearchTerm, onAddClick, viewMode, setViewMode }) {
    return (
        <header className="header">
            <div className="header-inner">
                <div className="flex h-16 items-center justify-between">
                    <div className="brand">
                        <div className="brand-icon">
                            <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.214-1.001-.58-1.372l-4.5-4.5a1.125 1.125 0 00-1.591 0L10.39 16.23a.75.75 0 01-1.06 0l-2.872-2.872a.75.75 0 010-1.06l3.172-3.172a1.125 1.125 0 000-1.591l-4.5-4.5A2.25 2.25 0 006.75 2.25H5.25A2.25 2.25 0 003 4.5v2.25z"></path>
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight primary-text">Contact Book</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"> search </span>
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="search-input"
                                placeholder="Search contacts"
                                type="text"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setViewMode && setViewMode("table")}
                                className={`action-btn ${viewMode === "table" ? "selected" : "muted"}`}
                                title="Table view"
                                aria-pressed={viewMode === "table"}
                                aria-label="Table view"
                            >
                                <span className="material-symbols-outlined" aria-hidden>
                                    table_rows
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setViewMode && setViewMode("grid")}
                                className={`action-btn ${viewMode === "grid" ? "selected" : "muted"}`}
                                title="Tile view"
                                aria-pressed={viewMode === "grid"}
                                aria-label="Tile view"
                            >
                                <span className="material-symbols-outlined" aria-hidden>
                                    grid_view
                                </span>
                            </button>

                        </div>

                        <button
                            onClick={onAddClick}
                            className="btn-primary"
                        >
                            <span className="material-symbols-outlined"> add </span>
                            <span>Add Contact</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
