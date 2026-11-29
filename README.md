# 💸 PayPause — Think Before Money Moves

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-PAYPAUSE-172554?style=for-the-badge" alt="PayPause"/>
  <img src="https://img.shields.io/badge/STATUS-ACTIVE%20DEVELOPMENT-16A34A?style=for-the-badge" alt="Active Development"/>
  <img src="https://img.shields.io/badge/BUILT%20FOR-DIGITAL%20FINANCIAL%20SAFETY-0F766E?style=for-the-badge" alt="Digital Financial Safety"/>
</p>

<p align="center">
  <strong>An intelligent financial safety and personal money-management platform designed for India's digital payment ecosystem.</strong>
</p>

<p align="center">
  <a href="https://paypause-guard-a-001e.vercel.app/"><strong>🌐 Live Application</strong></a>
  &nbsp; • &nbsp;
  <a href="https://github.com/Ayushcodes-hub/PayPause"><strong>📂 GitHub Repository</strong></a>
  &nbsp; • &nbsp;
  <a href="https://paypause-api-python.onrender.com/docs"><strong>📖 API Documentation</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?style=flat-square&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=flat-square&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-Frontend-646CFF?style=flat-square&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3FCF8E?style=flat-square&logo=supabase&logoColor=white"/>
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white"/>
  <img src="https://img.shields.io/badge/Groq-Optional%20AI-F55036?style=flat-square"/>
  <img src="https://img.shields.io/badge/Flagsmith-Feature%20Flags-5B4BDB?style=flat-square"/>
  <img src="https://img.shields.io/badge/License-See%20Repository-64748B?style=flat-square"/>
</p>

---

## 📌 Table of Contents

1. [Introduction](#-introduction)
2. [The Problem](#-the-problem)
3. [Vision and Objectives](#-vision-and-objectives)
4. [Platform Capabilities](#-platform-capabilities)
   - [PayGuard](#1-payguard--digital-payment-safety)
   - [BillSense](#2-billsense--electricity-bill-intelligence)
   - [Payment Passport](#3-payment-passport--payment-safety-history)
   - [Payment Management](#4-payment-management--financial-transaction-tracking)
   - [Subscription Management](#5-subscription-management--recurring-expense-intelligence)
   - [Recovery Desk](#6-recovery-desk--payment-dispute-assistance)
   - [Experiments and Feature Management](#7-experiments--feature-management)
5. [System Architecture](#-system-architecture)
6. [Technology Stack](#-technology-stack)
7. [Repository Structure](#-repository-structure)
8. [Application Workflow](#-application-workflow)
9. [Getting Started](#-getting-started)
10. [Environment Configuration](#-environment-configuration)
11. [Running the Application](#-running-the-application)
12. [API Reference](#-api-reference)
13. [Database and Persistence](#-database-and-persistence)
14. [Authentication and Security](#-authentication-and-security)
15. [Testing and Quality Assurance](#-testing-and-quality-assurance)
16. [Deployment](#-deployment)
17. [Limitations and Responsible Use](#-limitations-and-responsible-use)
18. [Development and Contribution](#-development-and-contribution)
19. [Project Documentation](#-project-documentation)
20. [Future Scope](#-future-scope)
21. [Acknowledgements](#-acknowledgements)

---

## 🌟 Introduction

**PayPause** is a modular financial safety and personal money-management platform built to help people make more informed decisions in an increasingly digital financial ecosystem.

India's rapid adoption of UPI, QR-based payments, online subscriptions, digital utilities, and instant transactions has made financial services more accessible. However, convenience also introduces challenges involving suspicious payment requests, misleading payment links, unfamiliar electricity-bill charges, recurring expenses, and complicated payment-dispute procedures.

PayPause brings several practical financial tools into one integrated workspace.

Its central philosophy is simple:

> **Think Before Money Moves.**

Rather than attempting to replace existing banking infrastructure, PayPause focuses on the information, analysis, organisation, and decision-support processes that surround everyday financial activity.

The platform combines a React and TypeScript frontend with a Python FastAPI backend, Supabase authentication and persistence, deterministic analysis services, and optional external integrations.

### What PayPause aims to accomplish

- Help users examine suspicious UPI identifiers and payment URLs.
- Decode and assess supported payment QR codes.
- Extract and analyse information from electricity bills.
- Maintain a history of payment-safety assessments.
- Organise recorded payments and refunds.
- Monitor recurring financial commitments.
- Structure payment incidents and supporting evidence.
- Prepare complaint drafts for user review.
- Support controlled experiments and feature management.

### Platform at a glance

| Attribute | Description |
|---|---|
| Project | PayPause |
| Tagline | Think Before Money Moves |
| Domain | Financial technology and digital payment safety |
| Primary audience | Users of India's digital payment ecosystem |
| Frontend | React, TypeScript and Vite |
| Backend | Python and FastAPI |
| Authentication | Supabase Auth |
| Database | Supabase PostgreSQL |
| Optional AI | Groq |
| Feature management | Flagsmith |
| Frontend deployment | Vercel |
| Backend deployment | Render |
| Architecture | Modular full-stack application |

---

## 🚨 The Problem

Digital financial transactions frequently require users to make decisions with incomplete information.

Consider some common situations:

- A person receives an unfamiliar UPI collect request and cannot easily evaluate the payment identifier.
- A QR code contains a payment destination that is not immediately visible.
- A payment URL contains unusual hostname structures or suspicious characteristics.
- An electricity bill contains unfamiliar charges or unexpected consumption figures.
- Multiple recurring subscriptions make it difficult to understand monthly financial commitments.
- A failed or unauthorised payment requires evidence collection and structured follow-up.

These problems are often handled through separate applications, manual calculations, screenshots, spreadsheets, and disconnected complaint procedures.

PayPause attempts to reduce this fragmentation by bringing related capabilities into a single workspace.

### The proposed approach

| Existing challenge | PayPause capability |
|---|---|
| Unfamiliar UPI identifiers | PayGuard |
| Suspicious payment URLs | PayGuard |
| Hidden QR payment information | PayGuard |
| Difficult-to-understand electricity bills | BillSense |
| Scattered safety-assessment history | Payment Passport |
| Disorganised transaction records | Payment Management |
| Untracked recurring expenses | Subscription Management |
| Complicated payment-dispute preparation | Recovery Desk |
| Controlled feature evaluation | Experiments |

---

## 🎯 Vision and Objectives

The long-term vision of PayPause is to make digital financial decisions more understandable, organised, and informed.

### Core objectives

**1. Improve digital payment awareness**

Provide structured analysis of suspicious payment identifiers, URLs, and QR codes.

**2. Improve financial visibility**

Help users understand recorded payments, refunds, and recurring financial commitments.

**3. Simplify utility-bill interpretation**

Transform supported electricity-bill documents into structured information.

**4. Improve incident organisation**

Help users maintain relevant payment-dispute information, evidence references, and complaint drafts.

**5. Build an extensible platform**

Maintain a modular backend architecture that can accommodate additional financial tools and integrations.

**6. Preserve user accountability**

Present findings and recommendations as decision-support information rather than automatically authorising financial actions.

---

# 🧩 Platform Capabilities

PayPause is organised into specialised modules. Each module addresses a different part of the user's financial-information workflow.

## 1. PayGuard — Digital Payment Safety

**Purpose:** Examine payment-related information and identify potentially suspicious characteristics before a user proceeds.

PayGuard is designed to analyse supported UPI identifiers, payment URLs, and QR-code images.

### Supported input categories

- UPI IDs
- Payment URLs
- Combined UPI and URL assessments
- Supported QR-code images

### UPI analysis

The assessment process can inspect:

- Identifier structure and formatting.
- Suspicious keywords and patterns.
- Unusual separators and punctuation.
- Potentially misleading identifier characteristics.
- Relevant risk indicators.

### URL analysis

PayGuard evaluates characteristics such as:

- URL structure.
- Hostname characteristics.
- HTTPS and HTTP usage.
- Embedded credentials.
- IP-address-based destinations.
- Punycode indicators.
- URL-shortening services.
- Unusual ports.
- Deep subdomains.
- Suspicious hostname patterns.

### QR-code assessment workflow

```text
       USER UPLOADS QR IMAGE
                |
                v
       IMAGE VALIDATION
                |
                v
        QR CODE DECODING
                |
                v
      PAYMENT URI EXTRACTION
                |
                v
       INPUT CLASSIFICATION
                |
          +-----+-----+
          |           |
          v           v
       UPI ID       PAYMENT URL
          |           |
          v           v
       UPI ANALYSIS  URL ANALYSIS
          |           |
          +-----+-----+
                |
                v
       STRUCTURED ASSESSMENT
                |
                v
       RESULT AND RECOMMENDATIONS
```

### Risk classification

The configured heuristic scoring system uses the following severity bands:

| Score | Classification |
|---:|---|
| 0–19 | Low |
| 20–39 | Moderate |
| 40–69 | High |
| 70–100 | Critical |

An assessment can include:

- Risk score.
- Severity classification.
- Detected indicators.
- Supporting evidence.
- Evidence severity.
- Recommendations.
- Assessment identifier.
- Coverage and limitation information.

**Important:** The score is a heuristic indicator, not a statistical probability of fraud. A low score does not prove that a payment request is legitimate.

---

## 2. BillSense — Electricity Bill Intelligence

**Purpose:** Make supported electricity bills easier to understand through document extraction, validation, and consumption analysis.

BillSense processes supported documents and attempts to convert their contents into structured information.

### Supported document formats

- PDF
- PNG
- JPEG
- WEBP

### Document-processing architecture

```text
             ELECTRICITY BILL
                    |
                    v
            DOCUMENT VALIDATION
                    |
                    v
             DOCUMENT DETECTION
                    |
             +------+------+
             |             |
             v             v
        NATIVE PDF     IMAGE / SCANNED PDF
        EXTRACTION          |
             |              v
             |           RAPIDOCR
             |              |
             +------+-------+
                    |
                    v
                TEXT PARSING
                    |
                    v
               FIELD EXTRACTION
                    |
                    v
                BILL VALIDATION
                    |
                    v
             CONSUMPTION ANALYSIS
                    |
                    v
             OPTIONAL AI EXPLANATION
                    |
                    v
              STRUCTURED RESULT
```

### Information extraction

Depending on document quality and provider format, BillSense may extract:

- Electricity provider.
- Consumer name.
- Consumer number.
- Bill number.
- Billing period.
- Bill date.
- Due date.
- Previous meter reading.
- Current meter reading.
- Units consumed.
- Energy charges.
- Fixed charges.
- Taxes.
- Late fees.
- Total payable amount.

### Validation and analytical capabilities

- Required-field validation.
- Numeric-value validation.
- Meter-reading consistency checks.
- Charge arithmetic checks.
- Billing-period analysis.
- Average daily consumption calculations.
- Consumption observations.
- OCR confidence information where available.

### Utility coverage

The implementation includes provider-specific patterns for selected Indian electricity utilities, including:

- BESCOM
- MESCOM
- HESCOM
- GESCOM
- CESC
- TANGEDCO
- MSEDCL
- KSEB

Provider coverage depends on document layout and extraction patterns. It should not be interpreted as universal compatibility with every bill issued by these utilities.

### Document safeguards

The implementation includes configured document-processing constraints:

| Constraint | Configured limit |
|---|---:|
| Upload size | 10 MB |
| PDF page count | 10 pages |
| Image dimensions | 20 megapixels |
| Password-protected PDFs | Unsupported |

### Optional AI assistance

Groq can provide an additional explanatory layer when configured.

The deterministic extraction, validation, and calculations remain distinct from optional AI-generated explanations.

---

## 3. Payment Passport — Payment Safety History

**Purpose:** Maintain a structured history of PayGuard safety assessments.

Payment Passport provides a way to revisit previous assessments rather than treating each safety check as an isolated interaction.

### Capabilities

- Persisting payment-safety assessments.
- Retrieving user-specific assessment history.
- Paginated assessment retrieval.
- Looking up individual assessments.
- Deleting assessments.
- Supabase PostgreSQL integration.
- Authenticated user-scoped access.

### Typical workflow

```text
PAYMENT SAFETY ASSESSMENT
            |
            v
     STRUCTURED RESULT
            |
            v
     AUTHENTICATED USER
            |
            v
     PAYMENT PASSPORT
            |
            v
     PERSISTENT HISTORY
            |
            v
     FUTURE RETRIEVAL
```

Payment Passport stores safety-assessment records. It is not a bank account, wallet, or independent transaction ledger.

---

## 4. Payment Management — Financial Transaction Tracking

**Purpose:** Provide a structured place to organise recorded payment activity.

### Capabilities

- Create payment records.
- Retrieve payment history.
- Filter payment records.
- Retrieve individual payments.
- Update supported payment information.
- Track refund activity.
- Generate payment summaries.
- Check for duplicate payment records.

### Filtering dimensions

The API supports filtering around relevant payment attributes, including:

- Transaction references.
- Dates.
- Amounts.
- Categories.
- Merchants.
- Providers.
- Payment status.

### Financial visibility

The module is intended to help users organise and review recorded financial activity.

It does not directly initiate bank transfers, authorise transactions, or execute refunds.

---

## 5. Subscription Management — Recurring Expense Intelligence

**Purpose:** Help users understand and organise recurring financial commitments.

Subscriptions can become difficult to track when different services renew at different intervals.

### Capabilities

- Create subscription records.
- List subscriptions.
- Retrieve individual subscriptions.
- Update subscription details.
- Pause and resume supported records.
- Delete subscription records.
- Calculate monthly-equivalent recurring costs.
- Summarise recurring financial commitments.
- Track renewal-related information.

### Example workflow

```text
     CREATE SUBSCRIPTION
              |
              v
       STORE DETAILS
              |
              v
      NORMALISE BILLING
         FREQUENCY
              |
              v
      MONTHLY EQUIVALENT
              |
              v
       FINANCIAL SUMMARY
              |
              v
       RENEWAL VISIBILITY
```

The module manages recorded subscription information; it does not independently cancel subscriptions with external merchants.

---

## 6. Recovery Desk — Payment Dispute Assistance

**Purpose:** Help users organise information when a payment goes wrong.

Recovery Desk focuses on structured incident preparation and evidence organisation.

### Capabilities

- Create payment incidents.
- List incidents.
- Retrieve incident details.
- Update incident information and status.
- Maintain incident timelines.
- Manage evidence references.
- Remove individual evidence items.
- Generate structured complaint drafts.
- Organise follow-up information.

### Recovery workflow

```text
       PAYMENT INCIDENT
               |
               v
        INCIDENT RECORD
               |
               v
       INCIDENT DETAILS
               |
               v
       EVIDENCE REFERENCES
               |
               v
       TIMELINE AND STATUS
               |
               v
       COMPLAINT DRAFT
               |
               v
       USER REVIEW
               |
               v
       OFFICIAL CHANNEL
```

Complaint drafts are intended to help users prepare information for the appropriate official channels.

The module does not automatically file complaints, contact banks, reverse payments, or guarantee recovery.

---

## 7. Experiments and Feature Management

**Purpose:** Support controlled feature evaluation and experimentation.

### Capabilities

- Retrieve available experiment scenarios.
- Assign experiment variants.
- Submit experiment attempts.
- Record experiment events.
- Evaluate experiment results.
- Restrict aggregate telemetry to configured administrators.

### Flagsmith integration

Flagsmith supports server-side feature-flag evaluation and experiment-related configuration.

A deterministic fallback is available when the relevant Flagsmith environment key is not configured.

This allows the application to maintain a controlled development experience without requiring every optional integration to be available.

---

# 🏗️ System Architecture

PayPause follows a modular full-stack architecture that separates presentation, API handling, business logic, persistence, and external integrations.

## High-level architecture

```mermaid
flowchart TB
    U["User"] --> FE["React + TypeScript Frontend"]
    FE --> AUTH["Supabase Authentication"]
    FE --> API["FastAPI REST API"]

    API --> CORE["Core Application Layer"]

    CORE --> PG["PayGuard"]
    CORE --> BS["BillSense"]
    CORE --> PP["Payment Passport"]
    CORE --> PM["Payment Management"]
    CORE --> SM["Subscription Management"]
    CORE --> RD["Recovery Desk"]
    CORE --> EX["Experiments"]

    PG --> SERVICES["Service Layer"]
    BS --> SERVICES
    PP --> SERVICES
    PM --> SERVICES
    SM --> SERVICES
    RD --> SERVICES
    EX --> SERVICES

    SERVICES --> REPO["Repository Interfaces"]

    REPO --> DEV["Development Repositories"]
    REPO --> PROD["Production Repositories"]

    PROD --> DB["Supabase PostgreSQL"]

    SERVICES -. Optional .-> AI["Groq AI"]
    SERVICES -. Optional .-> FLAG["Flagsmith"]
```

## Architectural layers

| Layer | Responsibility |
|---|---|
| Frontend | Presentation, navigation, forms, and API integration |
| API | HTTP endpoints, request processing, and response contracts |
| Core | Application configuration, authentication, and shared infrastructure |
| Services | Business logic and domain-specific workflows |
| Schemas | Request and response validation |
| Repository interfaces | Persistence contracts |
| Development repositories | In-memory implementations |
| Production repositories | Supabase-backed implementations |
| Database | Persistent relational records |
| Integrations | Optional external AI and feature-management services |

### Design principles

- Separation of responsibilities.
- Modular domain organisation.
- Reusable service components.
- Explicit repository interfaces.
- Structured validation and error handling.
- Authenticated access to protected operations.
- User-scoped data handling.
- Deterministic analysis where practical.
- Optional rather than mandatory AI dependencies.
- Distinct development and production persistence implementations.

---

# 🛠️ Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| TypeScript | Static typing |
| Vite | Development server and build tooling |
| React Router | Client-side navigation |
| Supabase JavaScript SDK | Authentication and sessions |
| TanStack React Query | Server-state management |
| Zustand | Client-side state management |
| React Hook Form | Form management |
| Zod | Schema validation |
| Radix UI | Interface primitives |
| Lucide React | Iconography |
| Motion | UI animation |
| GSAP | Animation tooling |
| Three.js | 3D graphics |
| React Three Fiber / Drei | React-based 3D integration |
| ECharts | Data visualisation |
| PixiJS | 2D rendering |
| Oxlint | Frontend linting |

## Backend

| Technology | Purpose |
|---|---|
| Python | Backend language |
| FastAPI | REST API framework |
| Uvicorn | ASGI server |
| Pydantic | Data validation and settings |
| HTTPX | HTTP client |
| python-dotenv | Environment configuration |
| Pytest | Testing |
| pytest-asyncio | Asynchronous testing |

## Document processing and AI

| Technology | Purpose |
|---|---|
| RapidOCR | Optical character recognition |
| ONNX Runtime | OCR inference |
| PyMuPDF | PDF extraction and processing |
| Pillow | Image processing |
| ZXing-C++ | QR-code decoding |
| Groq | Optional AI-powered explanations |

## Database and integrations

| Technology | Purpose |
|---|---|
| Supabase Auth | User authentication |
| Supabase PostgreSQL | Relational persistence |
| Supabase Python SDK | Backend database access |
| Supabase JavaScript SDK | Frontend authentication |
| Flagsmith | Feature flags and experimentation |

## Development and deployment

| Technology | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source-code hosting |
| npm | Frontend package management |
| Vercel | Frontend deployment |
| Render | Backend deployment |

---

# 📂 Repository Structure

The repository is organised into frontend, backend, documentation, and database-related components.

```text
PayPause/
│
├── backend/
│   │
│   ├── app/
│   │   │
│   │   ├── api/
│   │   │   ├── v1/
│   │   │   │   ├── billsense.py
│   │   │   │   ├── payguard.py
│   │   │   │   └── payment_passport.py
│   │   │   │
│   │   │   ├── experiments.py
│   │   │   ├── payments.py
│   │   │   ├── recovery.py
│   │   │   └── subscriptions.py
│   │   │
│   │   ├── core/
│   │   │   ├── auth.py
│   │   │   ├── bhuvan_auth_bridge.py
│   │   │   ├── config.py
│   │   │   ├── dependencies.py
│   │   │   ├── exceptions.py
│   │   │   ├── logging.py
│   │   │   ├── middleware.py
│   │   │   ├── security.py
│   │   │   └── supabase.py
│   │   │
│   │   ├── integrations/
│   │   │   └── flagsmith/
│   │   │
│   │   ├── repositories/
│   │   │   ├── development/
│   │   │   ├── interfaces/
│   │   │   └── production/
│   │   │
│   │   ├── schemas/
│   │   │
│   │   ├── services/
│   │   │   ├── ai/
│   │   │   ├── billsense/
│   │   │   ├── experiments/
│   │   │   ├── payguard/
│   │   │   ├── payments/
│   │   │   ├── recovery/
│   │   │   └── subscriptions/
│   │   │
│   │   ├── dev_main.py
│   │   └── main.py
│   │
│   ├── tests/
│   │   ├── ayush/
│   │   └── bhuvan/
│   │
│   └── requirements.txt
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   └── supabase.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
│
├── docs/
│   ├── BHUVAN_IMPLEMENTATION_REPORT.md
│   ├── FLAGS_EXPERIMENT.md
│   ├── INTEGRATION_GUIDE.md
│   ├── PAYMENT_MANAGEMENT_SPECIFICATION.md
│   └── RECOVERY_SPECIFICATION.md
│
├── supabase/
│   └── migrations/
│
└── README.md
```

---

# 🔄 Application Workflow

The platform follows a typical authenticated application workflow.

1. A user accesses the web application.
2. The frontend provides authentication through Supabase.
3. The authenticated session is used when making protected API requests.
4. FastAPI receives and validates incoming requests.
5. Domain-specific services execute the relevant application logic.
6. Repository implementations handle data access.
7. The API returns structured results to the frontend.
8. The frontend presents the results in the appropriate workspace module.

The precise persistence implementation depends on the application's configured environment.

---

# 🚀 Getting Started

Follow these instructions to run PayPause locally.

## Prerequisites

Install the following software:

| Requirement | Purpose |
|---|---|
| Python 3.x | Backend runtime |
| Node.js | Frontend runtime |
| npm | Frontend package management |
| Git | Repository management |
| Supabase account | Authentication and database services |
| Code editor | Development environment |

Recommended: use a recent supported Node.js LTS release and a compatible Python environment.

## 1. Clone the repository

```bash
git clone https://github.com/Ayushcodes-hub/PayPause.git
```

Navigate into the project:

```bash
cd PayPause
```

## 2. Configure the backend

Navigate into the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Activate it on Windows CMD:

```cmd
.venv\Scripts\activate.bat
```

Activate it on Linux or macOS:

```bash
source .venv/bin/activate
```

Install the backend dependencies:

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Return to the repository root when required:

```bash
cd ..
```

## 3. Configure the frontend

Open another terminal from the repository root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

## 4. Configure environment variables

Create the backend and frontend environment files described in the next section.

Do not commit credentials or private environment files.

## 5. Start the backend and frontend

Start the backend and frontend in separate terminals using the commands below.

---

# 🔐 Environment Configuration

PayPause uses environment variables to separate application configuration from source code.

## Backend configuration

Create:

```text
backend/.env
```

Use the following template and replace placeholders with the appropriate configuration values.

```env
APP_NAME=PayPause
APP_VERSION=3.0.0

ENVIRONMENT=development
DEBUG=true

API_V1_PREFIX=/api/v1

HOST=127.0.0.1
PORT=8000

LOG_LEVEL=INFO

CORS_ORIGINS=http://localhost:5173

SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLIC_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_BACKEND_ONLY_SERVICE_ROLE_KEY

AI_PROVIDER=groq
AI_API_KEY=YOUR_GROQ_API_KEY
AI_MODEL=YOUR_SUPPORTED_GROQ_MODEL
AI_REQUEST_TIMEOUT_SECONDS=30

FLAGSMITH_ENVIRONMENT_KEY=
FLAGSMITH_API_URL=
FLAGSMITH_REQUEST_TIMEOUT_SECONDS=10
```

Additional configuration values may be defined by the backend settings and individual modules. Refer to the existing configuration files and environment template before introducing new variables.

## Frontend configuration

Create:

```text
frontend/.env.local
```

```env
VITE_API_BASE_URL=http://127.0.0.1:8000

VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co

VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLIC_KEY
```

### Environment-variable security

**Never expose the following in frontend code:**

- Supabase service-role keys.
- Private AI provider API keys.
- Administrative credentials.
- Database passwords.
- Private signing secrets.

Frontend variables prefixed with `VITE_` are bundled into browser-accessible application code. Only public client configuration belongs there.

Keep `.env`, `.env.local`, and other secret-bearing files out of Git.

---

# ▶️ Running the Application

## Backend

From the `backend` directory, activate the virtual environment and execute:

```bash
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The backend should be available at:

```text
http://127.0.0.1:8000
```

### Interactive API documentation

```text
http://127.0.0.1:8000/docs
```

### Alternative API documentation

```text
http://127.0.0.1:8000/redoc
```

## Frontend

From the `frontend` directory:

```bash
npm run dev
```

Vite normally makes the development application available at:

```text
http://localhost:5173
```

## Production frontend build

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

---

# 📡 API Reference

PayPause exposes REST endpoints through FastAPI.

The interactive OpenAPI documentation provides the authoritative request and response schemas for the running backend.

**Production API documentation:**

https://paypause-api-python.onrender.com/docs

**Local API documentation:**

http://127.0.0.1:8000/docs

## Health and application endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Application information |
| GET | `/health` | Health check |
| GET | `/health/live` | Liveness check |
| GET | `/health/ready` | Readiness check |
| GET | `/api/v1/health` | Versioned API health |

## PayGuard, BillSense and Payment Passport

Base prefix: `/api/v1`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/payguard/assess` | Assess payment-related inputs |
| POST | `/api/v1/payguard/assess-qr` | Assess a QR image |
| POST | `/api/v1/billsense/analyze` | Analyse an electricity bill |
| GET | `/api/v1/payment-passport/assessments` | Retrieve assessment history |
| GET | `/api/v1/payment-passport/assessments/{assessment_id}` | Retrieve an individual assessment |
| DELETE | `/api/v1/payment-passport/assessments/{assessment_id}` | Delete an assessment |
| GET | `/api/v1/auth/me` | Retrieve authenticated user information |

## Payment Management

Base prefix: `/api/payments`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/payments` | Create a payment record |
| GET | `/api/payments` | Retrieve payment records |
| GET | `/api/payments/refunds` | Retrieve refund activity |
| GET | `/api/payments/summary` | Retrieve payment summary |
| GET | `/api/payments/{payment_id}` | Retrieve an individual payment |
| PATCH | `/api/payments/{payment_id}` | Update supported payment fields |

## Subscription Management

Base prefix: `/api/subscriptions`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/subscriptions` | Create a subscription |
| GET | `/api/subscriptions` | Retrieve subscriptions |
| GET | `/api/subscriptions/summary` | Retrieve recurring-expense summary |
| GET | `/api/subscriptions/{subscription_id}` | Retrieve an individual subscription |
| PATCH | `/api/subscriptions/{subscription_id}` | Update subscription information |
| POST | `/api/subscriptions/{subscription_id}/pause` | Pause a subscription record |
| POST | `/api/subscriptions/{subscription_id}/resume` | Resume a subscription record |
| DELETE | `/api/subscriptions/{subscription_id}` | Delete a subscription record |

## Recovery Desk

Base prefix: `/api/recovery`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/recovery/incidents` | Create an incident |
| GET | `/api/recovery/incidents` | List incidents |
| GET | `/api/recovery/incidents/{incident_id}` | Retrieve incident details |
| PATCH | `/api/recovery/incidents/{incident_id}` | Update incident information |
| POST | `/api/recovery/incidents/{incident_id}/complaint-draft` | Generate a complaint draft |
| DELETE | `/api/recovery/incidents/{incident_id}/evidence/{evidence_id}` | Remove an evidence item |

## Experiments

Base prefix: `/api/experiments`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/experiments/scenarios` | Retrieve experiment scenarios |
| POST | `/api/experiments/assign` | Assign an experiment variant |
| POST | `/api/experiments/submit` | Submit an experiment attempt |
| GET | `/api/experiments/status` | Retrieve restricted experiment telemetry |

> **API note:** The tables provide an overview of the documented application routes. Consult the live OpenAPI specification for exact request fields, response models, authentication requirements, validation constraints, and status codes.

---

# 🗄️ Database and Persistence

PayPause uses Supabase PostgreSQL for persistent application data and Supabase Auth for identity management.

The backend separates repository contracts from their concrete implementations.

## Persistence architecture

```mermaid
flowchart TD
    SERVICE["Application Service"]
    INTERFACE["Repository Interface"]
    DEV["Development Repository"]
    PROD["Production Repository"]
    DB["Supabase PostgreSQL"]

    SERVICE --> INTERFACE
    INTERFACE --> DEV
    INTERFACE --> PROD
    PROD --> DB
```

### Repository implementations

**Development repositories**

In-memory adapters can support development and testing without requiring every workflow to depend on a live database.

Their contents are generally process-local and should not be treated as durable storage.

**Production repositories**

Supabase-backed implementations provide persistent storage when the production configuration and database schema are correctly configured.

### Database migrations

Database migrations are maintained in:

```text
supabase/migrations/
```

The repository includes migration files covering initial profile structures, Payment Passport, and production persistence changes.

### Migration procedure

Before applying migrations to a live Supabase project:

1. Confirm the target project.
2. Review the SQL changes.
3. Back up important existing data.
4. Test the migrations against a staging environment.
5. Apply migrations in the intended order.
6. Verify tables, constraints, indexes, functions, and access policies.
7. Test authenticated reads and writes.

A migration file being present in GitHub does not establish that it has already been applied to the deployed database.

---

# 🛡️ Authentication and Security

PayPause integrates Supabase Auth for user authentication.

The frontend manages the authentication session and supplies the access token when communicating with protected backend endpoints.

### Authentication flow

```text
       USER
        |
        v
   SUPABASE AUTH
        |
        v
  AUTHENTICATED SESSION
        |
        v
   ACCESS TOKEN
        |
        v
  FASTAPI BACKEND
        |
        v
 TOKEN / USER VALIDATION
        |
        v
 AUTHENTICATED REQUEST
        |
        v
 PROTECTED APPLICATION API
```

### Request authentication

Protected API requests use a bearer-token authorization header:

```http
Authorization: Bearer <SUPABASE_ACCESS_TOKEN>
```

The backend validates the authenticated identity before processing protected operations.

### Security considerations

- Keep administrative credentials exclusively on the backend.
- Never expose service-role keys in browser bundles.
- Keep private environment files out of source control.
- Validate incoming request data.
- Apply ownership checks to user-specific records.
- Review Supabase Row Level Security policies.
- Restrict administrator-only operations.
- Configure trusted CORS origins.
- Use HTTPS in deployed environments.
- Avoid logging authentication tokens and secrets.
- Keep development fallback identities out of production.
- Review database permissions whenever schemas change.

### Security boundary

PayPause provides decision-support functionality. Its assessment results must not be interpreted as bank verification, guaranteed fraud detection, or proof of transaction legitimacy.

---

# 🧪 Testing and Quality Assurance

Testing is important because PayPause handles financial information, document processing, authentication, and user-specific records.

## Backend test suite

From the repository root:

```bash
python -m pytest backend/tests -q
```

## Test individual test groups

```bash
python -m pytest backend/tests/ayush -q
```

```bash
python -m pytest backend/tests/bhuvan -q
```

## Backend compilation check

```bash
python -m compileall -q backend/app
```

## Frontend lint

```bash
cd frontend
npm run lint
```

## Frontend production build

```bash
npm run build
```

## Recommended verification checklist

- [ ] Backend starts successfully.
- [ ] Health endpoints respond correctly.
- [ ] Frontend development server starts.
- [ ] Frontend production build succeeds.
- [ ] Authentication works.
- [ ] Logout works.
- [ ] Protected API requests validate identity.
- [ ] PayGuard input validation works.
- [ ] QR processing handles invalid inputs.
- [ ] BillSense handles supported document formats.
- [ ] Payment Passport history is user-scoped.
- [ ] Payment Management operations are validated.
- [ ] Subscription Management operations are validated.
- [ ] Recovery Desk incident workflows are validated.
- [ ] Experiment permissions are verified.
- [ ] Database migrations match the deployed schema.
- [ ] Production integrations are tested independently.

A successful build or test suite should not be interpreted as proof that every live integration is operational.

---

# ☁️ Deployment

PayPause separates frontend and backend hosting.

| Component | Hosting platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Authentication | Supabase Auth |
| Database | Supabase PostgreSQL |

## Live application

**Frontend:**

https://paypause-guard-a-001e.vercel.app/

**Backend:**

https://paypause-api-python.onrender.com/

**Interactive API documentation:**

https://paypause-api-python.onrender.com/docs

## Frontend deployment — Vercel

The frontend is a Vite application.

Recommended build configuration:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js runtime | Node.js 24.x |

Configure the required frontend environment variables in the Vercel project settings.

```env
VITE_API_BASE_URL=https://YOUR_BACKEND_HOST
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_SUPABASE_KEY
```

## Backend deployment — Render

The backend is a FastAPI application served through Uvicorn.

The production service must be configured with:

- The correct backend source directory.
- The appropriate Python runtime.
- Required Python dependencies.
- A valid application start command.
- Supabase backend credentials.
- Correct CORS configuration.
- Optional integration credentials where required.

Example start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

The exact command and working directory should match the Render service configuration.

## Deployment verification

After deployment:

1. Open the frontend.
2. Confirm that the application loads.
3. Test registration and authentication.
4. Verify API connectivity.
5. Check backend health endpoints.
6. Test protected requests.
7. Confirm database access.
8. Test each important module.
9. Inspect frontend and backend logs.
10. Verify optional integrations separately.

---

# ⚠️ Limitations and Responsible Use

PayPause is an evolving financial-information and decision-support platform.

The following limitations are important.

### PayGuard

- Analysis is heuristic-based.
- It cannot guarantee detection of every fraudulent payment request.
- It does not independently verify a recipient's bank identity.
- A low-risk classification does not establish that a transaction is safe.
- URL analysis should not be treated as a substitute for an external reputation or security service.

### BillSense

- OCR can make extraction errors.
- Document layouts vary between electricity providers.
- Extracted values should be checked against the original document.
- Provider-specific parsing does not imply universal document compatibility.
- AI explanations can be inaccurate and should be reviewed.

### Payment Management

- Recorded payments are not necessarily verified bank transactions.
- The application does not execute transfers or refunds.

### Subscription Management

- Subscription records do not automatically cancel external subscriptions.
- Renewal information depends on the accuracy of the entered records.

### Recovery Desk

- Complaint drafts require user review.
- The module does not automatically submit complaints.
- It cannot guarantee a dispute outcome or recovery of funds.

### Integrations and persistence

- Optional services require valid configuration.
- In-memory repositories are not durable.
- Supabase-backed persistence depends on the deployed schema and configuration.
- A successful deployment does not establish that every external service is functioning.

---

# 👨‍💻 Development and Contribution

Contributions, suggestions, issue reports, and improvements are welcome.

## Recommended development workflow

Create a feature branch:

```bash
git switch main
git pull --ff-only origin main
git switch -c feature/your-feature
```

Make changes and run relevant tests.

Inspect the changes:

```bash
git status
git diff --check
git diff
```

Stage only the intended files:

```bash
git add <specific-files>
```

Commit:

```bash
git commit -m "feat: describe your change"
```

Push:

```bash
git push -u origin feature/your-feature
```

Open a pull request targeting `main`.

## Contribution guidelines

- Keep modules separated by responsibility.
- Preserve existing API contracts unless changes are coordinated.
- Follow established repository and service patterns.
- Add tests for new features and bug fixes.
- Document new environment variables.
- Document new API endpoints.
- Avoid unrelated changes.
- Never commit credentials or environment files.
- Validate database changes before deployment.
- Review security implications of changes involving user data.

## Suggested branch conventions

```text
feature/<feature-name>
fix/<issue-description>
docs/<documentation-change>
refactor/<module-name>
test/<test-description>
```

---

# 📚 Project Documentation

Additional technical documentation is maintained in the `docs/` directory.

| Document | Description |
|---|---|
| `BHUVAN_IMPLEMENTATION_REPORT.md` | Backend implementation report |
| `INTEGRATION_GUIDE.md` | Integration and configuration guidance |
| `FLAGS_EXPERIMENT.md` | Feature-flag and experiment documentation |
| `PAYMENT_MANAGEMENT_SPECIFICATION.md` | Payment Management specification |
| `RECOVERY_SPECIFICATION.md` | Recovery Desk specification |

For complete API request and response definitions, consult FastAPI's generated Swagger documentation.

---

# 🔮 Future Scope

PayPause is designed to support continued development and expansion.

Potential future directions include:

### Digital payment intelligence

- Additional payment-identifier analysis.
- Broader QR-format support.
- More advanced threat-intelligence integrations.
- Expanded explainability for assessment results.

### Utility intelligence

- Broader electricity-provider document coverage.
- Improved OCR accuracy.
- Historical consumption comparisons.
- Additional bill-analysis insights.

### Financial organisation

- More advanced recurring-expense analytics.
- Better transaction categorisation.
- Improved reporting and export functionality.
- Additional financial summaries.

### Recovery assistance

- More structured incident workflows.
- Additional evidence-management capabilities.
- Improved complaint-draft templates.
- Better follow-up organisation.

### Platform engineering

- Expanded automated test coverage.
- Improved observability.
- Stronger production monitoring.
- Further performance optimisation.
- More extensive accessibility testing.

These are potential development directions, not claims of currently implemented functionality.

---

# 🙌 Acknowledgements

PayPause brings together modern web development, backend engineering, database integration, document processing, and financial-safety workflows.

The project builds on the work of the open-source communities and technologies behind:

- Python
- FastAPI
- React
- TypeScript
- Vite
- Supabase
- PostgreSQL
- RapidOCR
- ONNX Runtime
- PyMuPDF
- ZXing-C++
- Groq
- Flagsmith
- Vercel
- Render

Their tools and ecosystems make it possible to develop modular applications that combine practical utility with extensibility.

---

# 📄 Disclaimer

PayPause is an informational and decision-support application. It is not a bank, payment service provider, financial institution, law-enforcement authority, or official dispute-resolution platform.

PayPause does not guarantee that a payment recipient is legitimate, guarantee detection of every fraudulent request, initiate or reverse financial transactions, execute refunds, recover lost funds, or replace official complaint procedures.

Users should independently verify payment recipients, review extracted financial information, and contact their bank, payment provider, utility, or appropriate official institution when necessary.

---

# 🔗 Project Links

<p align="center">
  <a href="https://paypause-guard-a-001e.vercel.app/">
    <img src="https://img.shields.io/badge/OPEN-LIVE%20APPLICATION-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Application"/>
  </a>
  <a href="https://github.com/Ayushcodes-hub/PayPause">
    <img src="https://img.shields.io/badge/VIEW-SOURCE%20CODE-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
  </a>
  <a href="https://paypause-api-python.onrender.com/docs">
    <img src="https://img.shields.io/badge/EXPLORE-API%20DOCUMENTATION-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="API Documentation"/>
  </a>
</p>

**Repository:** https://github.com/Ayushcodes-hub/PayPause

**Primary branch:** `main`

**Frontend:** https://paypause-guard-a-001e.vercel.app/

**Backend:** https://paypause-api-python.onrender.com/

**API documentation:** https://paypause-api-python.onrender.com/docs

---

<p align="center">
  <strong>PAYPAUSE</strong>
</p>

<p align="center">
  <em>Think Before Money Moves.</em>
</p>

<p align="center">
  Making digital payment decisions more informed, financial commitments more visible, and payment-recovery workflows more organised.
</p>

<p align="center">
  <sub>Built with engineering, experimentation, and a focus on responsible financial technology.</sub>
</p>
