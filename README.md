# 🏙️ SmartSociety — Full-Stack Residential Community Management Platform

<p align="center">
  <img src="src/assets/screenshots/Dashboard.png" alt="SmartSociety Platform Banner" width="100%" style="border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,0.12);" />
</p>

<p align="center">
  <strong>An enterprise-grade housing society operations and resident engagement web platform featuring Role-Based Access Control (RBAC), contactless QR visitor entry, digitized maintenance billing, facility slot reservation, and real-time financial accounting.</strong>
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/Frontend-React%2019%20%7C%20Vite%206-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/Language-TypeScript%205.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" /></a>
  <a href="https://recharts.org/"><img src="https://img.shields.io/badge/Analytics-Recharts-22c55e?style=for-the-badge&logo=d3.js&logoColor=white" alt="Recharts" /></a>
  <img src="https://img.shields.io/badge/Architecture-Fullstack%20SPA-8A2BE2?style=for-the-badge" alt="Fullstack" />
</p>

---

## 📌 Table of Contents
- [✨ Executive Summary](#-executive-summary)
- [📸 Visual Showcase & Feature Walkthrough](#-visual-showcase--feature-walkthrough)
  - [1. Resident Self-Service Dashboard](#1-resident-self-service-dashboard)
  - [2. Executive Admin Governance Hub](#2-executive-admin-governance-hub)
  - [3. Tower, Flat & Resident Directory](#3-tower-flat--resident-directory)
  - [4. Maintenance & Repair Ticket Workflow](#4-maintenance--repair-ticket-workflow)
- [🌟 System Architecture & Capabilities](#-system-architecture--capabilities)
- [👥 Role-Based Access Control (RBAC) Matrix](#-role-based-access-control-rbac-matrix)
- [🛠️ Tech Stack & Engineering Decisions](#️-tech-stack--engineering-decisions)
- [📡 RESTful API Endpoints](#-restful-api-endpoints)
- [🚀 Quick Start & Installation](#-quick-start--installation)
- [👨‍💻 Author & Contact](#-author--contact)

---

## ✨ Executive Summary

Modern residential communities often struggle with fragmented manual operations: paper gate registers, unorganized WhatsApp complaint groups, delayed paper maintenance bills, and opaque cash ledgers.

**SmartSociety** solves these challenges by providing a unified, real-time web portal that digitizes every touchpoint of society governance:
- **Zero-Friction Resident Experience**: One-click visitor pass issuance, maintenance payment with instant receipt, facility slot booking, and tracked maintenance requests.
- **Data-Driven Administration**: Executive dashboards for income vs. expense analytics, society dues collection tracking, and audit-logged master vaults.
- **Contactless Gate Security**: Camera QR token scanner for guard stations with instant visitor check-in, check-out, and cab/delivery verification.
- **Staff Ticket Resolution**: Dedicated dispatching workflow where tickets transition from `OPEN` to `ASSIGNED`, `IN_PROGRESS`, and `RESOLVED` with technician audit histories.

---

## 📸 Visual Showcase & Feature Walkthrough

### 1. Resident Self-Service Dashboard
> **Personalized Resident Command Center** — provides apartment residents with an immediate snapshot of pending dues, active maintenance tickets, expected visitors, and society announcements.

<p align="center">
  <img src="src/assets/screenshots/Dashboard.png" alt="Resident Dashboard" width="95%" style="border-radius: 8px; border: 1px solid #e2e8f0;" />
</p>

* **Quick Action Controls**: Fast-track buttons to `Create Visitor Pass` and `Log Complaint` without navigating complex menus.
* **Key Metric Cards**:
  * **Maintenance Bill**: Displays current cycle dues (₹2,550 due 15 Aug 2026) with 1-click checkout modal integration.
  * **Active Complaints**: Tracks open service tickets in progress.
  * **Gate Visitors**: Displays today's active QR passes for seamless entry.
  * **Society Notices**: Live alert badge highlighting pinned announcements and emergency updates.
* **Emergency Broadcast Panel**: High-priority notices (e.g., Water Tank Cleaning Schedule) highlighted with severity tags.

---

### 2. Executive Admin Governance Hub
> **Real-Time Financial Intelligence & Society Operations** — empowering the Society President and Management Committee with financial charts and operational metrics.

<p align="center">
  <img src="src/assets/screenshots/Admin_Portal.png" alt="Executive Admin Governance Hub" width="95%" style="border-radius: 8px; border: 1px solid #e2e8f0;" />
</p>

* **Financial KPI Overview**:
  * **Monthly Collection**: Real-time tracked revenue with period-over-period percentage growth (`+8.4%`).
  * **Monthly Expenses**: Aggregated outflows categorized under Electricity, Security Guard salaries, and Lift AMC.
  * **Pending Dues**: Outstanding collection monitoring with one-click payment reminder dispatches.
  * **Net Reserve Fund**: Calculated surplus reserves for community development.
* **Visual Analytics (Powered by Recharts)**:
  * **Income vs Expenses Comparison**: Multi-month comparative bar charts illustrating collection stability.
  * **Expense Breakdown**: Donut chart detailing society budget allocations across vendors.
* **Quick Governance Actions**: Direct access to `Open Confidential Vault`, `Publish Notice`, and `Add Expense`.

---

### 3. Tower, Flat & Resident Directory
> **Structured Society Hierarchy & Occupancy Management** — complete directory of all residential units, ownership statuses, and registered vehicles.

<p align="center">
  <img src="src/assets/screenshots/Flats_Resisdent.png" alt="Tower Flat and Resident Directory" width="95%" style="border-radius: 8px; border: 1px solid #e2e8f0;" />
</p>

* **Tower Hierarchy Aggregates**:
  * **Tower A**: 5 Floors • 20 Units
  * **Tower B**: 5 Floors • 20 Units
  * **Tower C**: 4 Floors • 16 Units
* **Dynamic Search & Filtering**: Real-time search query filtering by Flat Number (e.g., `A-101`) or Resident Name (e.g., `Rishabh Yadav`).
* **Granular Occupancy Cards**:
  * **Resident Type Badging**: Visual distinction between `OWNER` (Emerald) and `TENANT` (Sky Blue).
  * **Contact & Census Metadata**: Registered primary contact number, total residing family members count, and registered vehicle RFID allocations.
* **New Resident Onboarding**: Modal workflow (`+ Add Flat / Resident`) to map new residents to unassigned units.

---

### 4. Maintenance & Repair Ticket Workflow
> **End-to-End Service Ticketing System** — transparent complaint dispatching with media attachments, technician assignments, and stage-by-stage audit histories.

<p align="center">
  <img src="src/assets/screenshots/Complaints.png" alt="Maintenance and Repair Tickets" width="95%" style="border-radius: 8px; border: 1px solid #e2e8f0;" />
</p>

* **Multi-Category Classification**: Pre-configured categories covering **Plumbing**, **Electrical**, **Lift**, **Cleaning**, **Security**, and **Water Supply**.
* **Visual Evidence Attachment**: High-resolution image preview embedded directly within the ticket card for rapid diagnosis.
* **Technician Assignment Tracking**: Clear assignment metadata indicating assigned staff (e.g., *Vikram Sharma*) and execution status.
* **5-Stage Workflow Timeline**:
  1. `OPEN` — Ticket created by resident.
  2. `ASSIGNED` — Admin reviews ticket and delegates to technician.
  3. `IN_PROGRESS` — Technician begins repair work on-site.
  4. `RESOLVED` — Maintenance completed with technician notes.
  5. `CLOSED` — Resident confirms satisfaction.

---

## 🌟 System Architecture & Capabilities

```
┌────────────────────────────────────────────────────────────────────────┐
│                          CLIENT (React 19 SPA)                         │
│  ┌───────────────────┐ ┌────────────────────┐ ┌─────────────────────┐  │
│  │ Resident Portal   │ │ Admin Vault Hub    │ │ Gate Security Guard │  │
│  └─────────┬─────────┘ └─────────┬──────────┘ └──────────┬──────────┘  │
│            │                     │                       │             │
│            ▼                     ▼                       ▼             │
│   Auth Context (Role-Based State) ──► Tailwind v4 + Lucide Icons       │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │ REST HTTP / JSON
┌────────────────────────────────────▼───────────────────────────────────┐
│                      BACKEND SERVER (Node.js / Express)                │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  API Gateway & Route Handlers (/api/*)                           │  │
│  │  • /api/complaints   • /api/bills       • /api/visitors          │  │
│  │  • /api/facilities   • /api/expenses    • /api/admin/master-vault│  │
│  └──────────────────────────────────┬───────────────────────────────┘  │
│                                     ▼                                  │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  Data Engine & Business Logic Layer                              │  │
│  │  • Dynamic QR Token Generator   • Concurrency Slot Validator     │  │
│  │  • Automated Financial Ledger   • Security Audit Logger          │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 👥 Role-Based Access Control (RBAC) Matrix

| Platform Capability | Resident | Society Admin | Gate Security | Staff / Technician |
| :--- | :---: | :---: | :---: | :---: |
| **Personal Apartment Overview** | ✅ | ✅ | ❌ | ❌ |
| **Raise Maintenance Tickets** | ✅ | ✅ | ❌ | ❌ |
| **Assign Tickets & Update Status** | ❌ | ✅ (Assign) | ❌ | ✅ (Update Status) |
| **Pay Maintenance Dues & Invoices** | ✅ | ✅ | ❌ | ❌ |
| **Generate QR Visitor Passes** | ✅ | ✅ | ❌ | ❌ |
| **Camera QR Pass Scanning & Entry** | ❌ | ✅ | ✅ | ❌ |
| **Reserve Amenities & Slots** | ✅ | ✅ | ❌ | ❌ |
| **Tower & Flat Occupancy Directory** | ❌ | ✅ | ❌ | ❌ |
| **Financial Ledger & Expense Logs** | ❌ | ✅ | ❌ | ❌ |
| **Security PIN Protected Master Vault** | ❌ | ✅ | ❌ | ❌ |

---

## 🛠️ Tech Stack & Engineering Decisions

| Domain | Technology | Justification |
| :--- | :--- | :--- |
| **Frontend Core** | **React 19 + TypeScript 5.8** | Modern concurrent rendering, strict type-safety across complex financial and resident models. |
| **Bundler & Dev Server** | **Vite 6** | Sub-second cold start and rapid HMR development cycles. |
| **Styling & Design** | **Tailwind CSS v4** | Modern utility-first CSS engine delivering clean dark/light contrast without runtime CSS overhead. |
| **Data Visualization** | **Recharts 3.10** | Responsive SVG charts for revenue vs. expenses bar comparisons and donut budget breakdowns. |
| **QR Code Engine** | **qrcode.react** | Instant vector QR code rendering for contactless visitor gate tokens. |
| **Backend Framework** | **Node.js 22 + Express 4** | High-throughput asynchronous REST API gateway serving both static assets and dynamic APIs. |
| **Full-Stack Architecture** | **Vite Middleware on Express** | Unified single-port deployment (Port 3000) for development and bundled production serving. |

---

## 📡 RESTful API Endpoints

### 🔐 Authentication & Directory
- `POST /api/auth/login` — Role-based authentication & token generation
- `POST /api/auth/register` — Onboard new resident & link apartment unit
- `GET /api/towers` — Fetch tower listings and total flat counts
- `GET /api/flats` — Retrieve full flat directory with occupancy status
- `POST /api/flats` — Create new flat allocation record

### 🎫 Complaints & Maintenance Ticketing
- `GET /api/complaints` — Retrieve complaints (filter by `residentId`, `staffId`, `status`)
- `POST /api/complaints` — Log a new complaint with category, description & photo
- `POST /api/complaints/:id/assign` — Assign staff technician to ticket
- `PATCH /api/complaints/:id/status` — Advance ticket lifecycle status

### 💳 Maintenance Billing & Financials
- `GET /api/bills` — Fetch maintenance invoices by resident or society
- `POST /api/payments/create-order` — Initialize payment gateway checkout order
- `POST /api/payments/verify` — Verify transaction & generate receipt number
- `GET /api/expenses` — List audited society expenditures
- `GET /api/expenses/summary` — Aggregated monthly collection, expenses, and net reserve

### 🛡️ Visitors & Gate Security
- `GET /api/visitors` — Fetch scheduled, active, and checked-out visitors
- `POST /api/visitors` — Generate digital QR entry pass with security token
- `POST /api/visitors/scan-qr` — Verify QR pass token at security gate
- `POST /api/visitors/:id/check-in` — Record timestamped entry & vehicle number
- `POST /api/visitors/:id/check-out` — Record exit timestamp

### 🏸 Facilities & Amenities Booking
- `GET /api/facilities` — Retrieve society amenities (Gym, Pool, Badminton, Hall)
- `GET /api/facilities/:id/slots` — Get date-specific hourly slots and availability
- `POST /api/facility-bookings` — Reserve time-slot with concurrency conflict validation

### 👑 Admin Master Vault (Confidential)
- `GET /api/admin/master-vault` — High-security aggregated database dump (Admin only)
- `POST /api/admin/master-vault/record` — Direct record mutation with audit log creation
- `DELETE /api/admin/master-vault/record` — Audit-logged record removal

---

## 🚀 Quick Start & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher

### 1. Clone the Repository
```bash
git clone https://github.com/rishabhric20-commits/smart-society-app.git
cd smart-society-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```

### 4. Start Development Server
```bash
npm run dev
```
> The application will boot up at **`http://localhost:3000`**

### 5. Build for Production
```bash
npm run build
npm start
```

---

## 👨‍💻 Author & Contact

**Rishabh Yadav**  
*Full-Stack Engineer & System Architect*

* **Email**: [rishabhric20@gmail.com](mailto:rishabhric20@gmail.com)
* **GitHub**: [@rishabhric20-commits](https://github.com/rishabhric20-commits)
* **Role**: Society Owner & Executive Admin (`SmartSociety Platform`)

---

## 📄 License
This project is open-sourced under the [MIT License](LICENSE).
