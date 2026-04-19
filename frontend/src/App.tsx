import { useState, useEffect, useCallback } from "react";
import VendorForm from "./components/VendorForm";
import VendorTable from "./components/VendorTable";
import { fetchVendors, createVendor, approveVendor } from "./api";
import type { Vendor, VendorCreate } from "./api";

export default function App() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [filter, setFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("vendor-portal-theme");
    return (saved === "light" ? "light" : "dark");
  });

  // Apply theme class to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("vendor-portal-theme", theme);
  }, [theme]);

  const loadVendors = useCallback(async () => {
    try {
      const category = filter === "All" ? undefined : filter;
      const data = await fetchVendors(category);
      setVendors(data);
    } catch (err) {
      console.error("Failed to load vendors:", err);
    }
  }, [filter]);

  useEffect(() => {
    loadVendors();
  }, [loadVendors]);

  async function handleCreate(data: VendorCreate) {
    setIsLoading(true);
    try {
      await createVendor(data);
      await loadVendors();
    } finally {
      setIsLoading(false);
    }
  }

  async function handleApprove(id: string) {
    try {
      await approveVendor(id);
      await loadVendors();
    } catch (err) {
      console.error("Failed to approve vendor:", err);
    }
  }

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <div className="app">
      {/* Ambient bg glow */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <header className="app-header">
        <div className="logo">
          <div className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div>
            <h1>Vendor Onboarding Portal</h1>
            <p className="header-subtitle">Manage your staffing agencies, freelance platforms & consultants</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="header-stats">
            <div className="stat-chip">
              <span className="stat-number">{vendors.length}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-chip stat-pending">
              <span className="stat-number">{vendors.filter((v) => v.status === "Pending Approval").length}</span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat-chip stat-approved">
              <span className="stat-number">{vendors.filter((v) => v.status === "Approved").length}</span>
              <span className="stat-label">Approved</span>
            </div>
          </div>

          <button
            id="theme-toggle"
            className="theme-toggle"
            onClick={toggleTheme}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <div className="theme-toggle-track">
              <svg className="theme-icon theme-icon-sun" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
              <svg className="theme-icon theme-icon-moon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <div className="theme-toggle-thumb" />
            </div>
          </button>
        </div>
      </header>

      <main className="main-content">
        <VendorForm onSubmit={handleCreate} isLoading={isLoading} />
        <VendorTable
          vendors={vendors}
          onApprove={handleApprove}
          filter={filter}
          onFilterChange={setFilter}
        />
      </main>
    </div>
  );
}
