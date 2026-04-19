import { useState } from "react";
import type { VendorCreate } from "../api";

interface Props {
  onSubmit: (data: VendorCreate) => Promise<void>;
  isLoading: boolean;
}

const CATEGORIES = ["Staffing Agency", "Freelance Platform", "Consultant"];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  return /^[\d\s\-+().]{7,20}$/.test(phone);
}

function isValidUrl(url: string): boolean {
  if (!url.trim()) return true; // optional
  try {
    new URL(url.startsWith("http") ? url : `https://${url}`);
    return true;
  } catch {
    return false;
  }
}

export default function VendorForm({ onSubmit, isLoading }: Props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Vendor name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!isValidEmail(email)) errs.email = "Enter a valid email address";
    if (!phone.trim()) errs.phone = "Phone number is required";
    else if (!isValidPhone(phone)) errs.phone = "Enter a valid phone number";
    if (companyWebsite.trim() && !isValidUrl(companyWebsite))
      errs.companyWebsite = "Enter a valid URL (e.g. https://example.com)";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);
    if (!validate()) return;
    try {
      await onSubmit({
        name: name.trim(),
        category,
        contact_email: email.trim(),
        phone_number: phone.trim(),
        company_website: companyWebsite.trim(),
        company_address: companyAddress.trim(),
        company_description: companyDescription.trim(),
      });
      setName("");
      setEmail("");
      setPhone("");
      setCompanyWebsite("");
      setCompanyAddress("");
      setCompanyDescription("");
      setCategory(CATEGORIES[0]);
      setErrors({});
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setErrors({ form: "Failed to register vendor. Please try again." });
    }
  }

  return (
    <div className="card form-card">
      <div className="card-header">
        <div className="card-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="19" y2="14" />
            <line x1="22" y1="11" x2="16" y2="11" />
          </svg>
        </div>
        <div>
          <h2>Register New Vendor</h2>
          <p className="card-subtitle">Add a new vendor to the onboarding pipeline</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} id="vendor-form" noValidate>
        {/* ── Basic Information ─────────────────────────────────── */}
        <div className="form-section-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Basic Information
        </div>

        <div className="form-group">
          <label htmlFor="vendor-name">Vendor Name</label>
          <input
            id="vendor-name"
            type="text"
            placeholder="e.g. Acme Staffing Inc."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? "input-error" : ""}
            autoComplete="off"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="vendor-category">Category</label>
          <select
            id="vendor-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* ── Contact Details ──────────────────────────────────── */}
        <div className="form-section-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Contact Details
        </div>

        <div className="form-group">
          <label htmlFor="vendor-email">Contact Email</label>
          <input
            id="vendor-email"
            type="email"
            placeholder="contact@vendor.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? "input-error" : ""}
            autoComplete="off"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="vendor-phone">Phone Number</label>
          <input
            id="vendor-phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={errors.phone ? "input-error" : ""}
            autoComplete="off"
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        {/* ── Company Information ──────────────────────────────── */}
        <div className="form-section-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
          Company Information
        </div>

        <div className="form-group">
          <label htmlFor="vendor-website">Company Website URL</label>
          <input
            id="vendor-website"
            type="url"
            placeholder="https://www.example.com"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
            className={errors.companyWebsite ? "input-error" : ""}
            autoComplete="off"
          />
          {errors.companyWebsite && <span className="error-text">{errors.companyWebsite}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="vendor-address">Company Address</label>
          <input
            id="vendor-address"
            type="text"
            placeholder="123 Business Ave, Suite 100, City, ST"
            value={companyAddress}
            onChange={(e) => setCompanyAddress(e.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="vendor-description">Company Description</label>
          <textarea
            id="vendor-description"
            placeholder="Brief description of services offered…"
            value={companyDescription}
            onChange={(e) => setCompanyDescription(e.target.value)}
            rows={3}
          />
        </div>

        {errors.form && <div className="error-banner">{errors.form}</div>}

        {success && (
          <div className="success-banner">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Vendor registered successfully!
          </div>
        )}

        <button type="submit" id="submit-vendor" className="btn-primary" disabled={isLoading}>
          {isLoading ? (
            <>
              <span className="spinner" />
              Registering…
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Register Vendor
            </>
          )}
        </button>
      </form>
    </div>
  );
}
