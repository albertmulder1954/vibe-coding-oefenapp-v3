"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { ProgressBar } from "../exercise/ProgressBar";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-surface px-4 py-3 lg:hidden">
        <h1 className="text-lg font-bold text-primary-dark">Oefenapp v3</h1>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 hover:bg-surface-hover"
          aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-surface shadow-xl">
            <div className="flex items-center justify-end p-4">
              <button
                onClick={() => setMenuOpen(false)}
                className="rounded-lg p-2 hover:bg-surface-hover"
              >
                <X size={24} />
              </button>
            </div>
            <Sidebar onNavigate={() => setMenuOpen(false)} />
            <div className="px-4 pt-4">
              <ProgressBar />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
