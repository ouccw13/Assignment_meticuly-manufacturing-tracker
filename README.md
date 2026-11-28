# Manufacturing Process & Resource Tracking Prototype

A full-stack manufacturing process tracking platform built with **Next.js (TypeScript + Tailwind CSS)** and **ASP.NET Core Web API (C# + SQLite)**. Designed to track multi-step custom manufacturing workflows, handle concurrent orders via a Kanban Board, monitor real-time resource consumption, and maintain full audit traceability.

---

## Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, SweetAlert2
- **Backend:** ASP.NET Core Web API (.NET 11.0+), Entity Framework Core
- **Database:** SQLite (`Meticuly.db` — automatically created and seeded on startup)

---

## Prerequisites

Please ensure the following tools are installed on your machine before running the application:
- [.NET SDK 11.0 or later](https://microsoft.com)
- [Node.js 24.0 or later](https://nodejs.org)

---

## How to Run Locally

### 1. Start the Backend API (`C# .NET + SQLite`)
Open a terminal and navigate to the `backend` directory:

```bash
cd BackEnd
cd meticuly_tracker_api
dotnet restore
dotnet run
```
* **Automatic Database Setup:** On first startup, the API will automatically create the `Meticuly.db` SQLite database and populate it with initial resource inventory and sample orders.
* **API Endpoint:** The backend server runs at **`http://localhost:5099`** (check your terminal output to confirm the active port).

---

### 2. Start the Frontend Web App (`Next.js`)
Open a **new terminal window** and navigate to the `frontend` directory:

```bash
cd FrontEnd
cd meticuly_tracker
npm install
```
*(Note: Ensure the API base URL in `src/services/api.ts` points to your running backend port, e.g., `http://localhost:5099`).*

Start the development server:
```bash
npm run dev
```
* Open your browser and visit **`http://localhost:3000`** to access the application.

---

## Key Features

- **4-Step Kanban Workflow:** Manage multiple concurrent orders across `3D Design`, `3D Printing`, `Post-Processing & QC`, and `Completed`.
- **Automated Resource Consumption & Validation:** Automatically deducts raw materials, machine time, and engineering labour at each step. Orders can be deleted while still in the '3D Design' step, using **SweetAlert2** notification 
- **Real-Time Inventory & Restock:** Visual progress bars for remaining stock with a 1-click **Restock** option for testing.
- **Audit Traceability:** Logs every resource deduction with Order Code, Step Name, Resource Used, and 24-hour timestamp (`Asia/Bangkok`, GMT+7).
- **Bilingual Support (i18n):** Instant UI language toggle between **Thai (`TH`)** and **English (`EN`)**.
