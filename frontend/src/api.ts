const API_BASE = "http://localhost:8000";

export interface Vendor {
  id: string;
  name: string;
  category: string;
  contact_email: string;
  phone_number: string;
  company_address: string;
  company_website: string;
  company_description: string;
  status: string;
  created_at: string;
}

export interface VendorCreate {
  name: string;
  category: string;
  contact_email: string;
  phone_number: string;
  company_address: string;
  company_website: string;
  company_description: string;
}

export async function fetchVendors(category?: string): Promise<Vendor[]> {
  const url = category
    ? `${API_BASE}/vendors?category=${encodeURIComponent(category)}`
    : `${API_BASE}/vendors`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch vendors");
  return res.json();
}

export async function createVendor(data: VendorCreate): Promise<Vendor> {
  const res = await fetch(`${API_BASE}/vendors`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail?.[0]?.msg || err.detail || "Failed to create vendor");
  }
  return res.json();
}

export async function approveVendor(vendorId: string): Promise<Vendor> {
  const res = await fetch(`${API_BASE}/vendors/${vendorId}/approve`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Failed to approve vendor");
  return res.json();
}
