import type { Vendor } from "../api";

interface Props {
  vendors: Vendor[];
  onApprove: (id: string) => void;
  filter: string;
  onFilterChange: (val: string) => void;
}

const CATEGORIES = ["All", "Staffing Agency", "Freelance Platform", "Consultant"];

export default function VendorTable({ vendors, onApprove, filter, onFilterChange }: Props) {
  return (
    <div className="card table-card">
      <div className="card-header">
        <div className="card-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="3" y1="15" x2="21" y2="15" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
        </div>
        <div>
          <h2>Registered Vendors</h2>
          <p className="card-subtitle">{vendors.length} vendor{vendors.length !== 1 ? "s" : ""} in the system</p>
        </div>
      </div>

      <div className="filter-bar">
        <label htmlFor="category-filter">Filter by Category:</label>
        <div className="pill-group">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              id={`filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
              className={`pill ${filter === c ? "pill-active" : ""}`}
              onClick={() => onFilterChange(c)}
              type="button"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {vendors.length === 0 ? (
        <div className="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <p>No vendors found</p>
          <span>Register a new vendor to get started</span>
        </div>
      ) : (
        <div className="table-wrapper">
          <table id="vendor-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Website</th>
                <th>Status</th>
                <th>Registered</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v.id} className="vendor-row">
                  <td className="cell-name">{v.name}</td>
                  <td>
                    <span className={`badge badge-category badge-${v.category.toLowerCase().replace(/\s+/g, "-")}`}>
                      {v.category}
                    </span>
                  </td>
                  <td className="cell-email">{v.contact_email}</td>
                  <td className="cell-phone">{v.phone_number || "—"}</td>
                  <td className="cell-website">
                    {v.company_website ? (
                      <a href={v.company_website.startsWith("http") ? v.company_website : `https://${v.company_website}`} target="_blank" rel="noopener noreferrer" className="website-link">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Visit
                      </a>
                    ) : (
                      <span className="cell-muted">—</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge ${v.status === "Approved" ? "badge-approved" : "badge-pending"}`}>
                      {v.status === "Approved" ? "✓ " : "⏳ "}
                      {v.status}
                    </span>
                  </td>
                  <td className="cell-date">
                    {new Date(v.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td>
                    {v.status === "Pending Approval" ? (
                      <button
                        className="btn-approve"
                        id={`approve-${v.id}`}
                        onClick={() => onApprove(v.id)}
                        title="Approve this vendor"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Approve
                      </button>
                    ) : (
                      <span className="approved-label">Approved</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
