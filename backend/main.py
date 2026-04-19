"""
Vendor Onboarding Portal — FastAPI Backend
In-memory vendor management API.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from enum import Enum
from uuid import uuid4
from datetime import datetime
from typing import Optional

# ── App Setup ──────────────────────────────────────────────────────────────────

app = FastAPI(
    title="Vendor Onboarding Portal API",
    description="API for registering and managing vendors",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Models ─────────────────────────────────────────────────────────────────────

class VendorCategory(str, Enum):
    STAFFING_AGENCY = "Staffing Agency"
    FREELANCE_PLATFORM = "Freelance Platform"
    CONSULTANT = "Consultant"


class VendorStatus(str, Enum):
    PENDING = "Pending Approval"
    APPROVED = "Approved"


class VendorCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=200, description="Vendor name")
    category: VendorCategory
    contact_email: EmailStr
    phone_number: str = Field(..., min_length=7, max_length=20, description="Contact phone number")
    company_address: str = Field("", max_length=500, description="Company address")
    company_website: str = Field("", max_length=300, description="Company website URL")
    company_description: str = Field("", max_length=1000, description="Brief company description")


class Vendor(BaseModel):
    id: str
    name: str
    category: VendorCategory
    contact_email: str
    phone_number: str
    company_address: str
    company_website: str
    company_description: str
    status: VendorStatus
    created_at: str


class VendorResponse(BaseModel):
    id: str
    name: str
    category: str
    contact_email: str
    phone_number: str
    company_address: str
    company_website: str
    company_description: str
    status: str
    created_at: str


# ── In-Memory Store ────────────────────────────────────────────────────────────

vendors: list[Vendor] = []

# ── Routes ─────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "Vendor Onboarding Portal API", "docs": "/docs"}


@app.post("/vendors", response_model=VendorResponse, status_code=201)
def create_vendor(vendor_data: VendorCreate):
    """Register a new vendor."""
    vendor = Vendor(
        id=str(uuid4()),
        name=vendor_data.name.strip(),
        category=vendor_data.category,
        contact_email=vendor_data.contact_email,
        phone_number=vendor_data.phone_number.strip(),
        company_address=vendor_data.company_address.strip(),
        company_website=vendor_data.company_website.strip(),
        company_description=vendor_data.company_description.strip(),
        status=VendorStatus.PENDING,
        created_at=datetime.utcnow().isoformat(),
    )
    vendors.append(vendor)
    return _vendor_to_response(vendor)


def _vendor_to_response(v: Vendor) -> VendorResponse:
    """Helper to convert a Vendor model to a VendorResponse."""
    return VendorResponse(
        id=v.id,
        name=v.name,
        category=v.category.value,
        contact_email=v.contact_email,
        phone_number=v.phone_number,
        company_address=v.company_address,
        company_website=v.company_website,
        company_description=v.company_description,
        status=v.status.value,
        created_at=v.created_at,
    )


@app.get("/vendors", response_model=list[VendorResponse])
def list_vendors(category: Optional[str] = None):
    """Return all registered vendors. Optionally filter by category."""
    result = vendors
    if category:
        result = [v for v in vendors if v.category.value == category]
    return [_vendor_to_response(v) for v in result]


@app.patch("/vendors/{vendor_id}/approve", response_model=VendorResponse)
def approve_vendor(vendor_id: str):
    """Approve a vendor by ID."""
    for vendor in vendors:
        if vendor.id == vendor_id:
            vendor.status = VendorStatus.APPROVED
            return _vendor_to_response(vendor)
    raise HTTPException(status_code=404, detail="Vendor not found")
