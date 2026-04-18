# Namow Secure Contact System 🛡️

A high-performance, enterprise-grade unified Contact and Communication Vault architecture, built with a **Security-by-Design** and **Zero-Latency** mindset.

This repository serves as a **Monorepo** containing two decoupled projects:
1. **`namow-api`**: A pristine Laravel REST API (Backend).
2. **`namow-client`**: A high-fidelity Next.js 15 Client (Frontend).

## ✨ Architecture Highlights

### 🚄 Zero-Latency Frontend (Next.js 15)
- **Server Actions:** All communication is proxied through native Node.js Server Actions, meaning the frontend completely obscures the `/api/contact` endpoint from the public DOM.
- **Glassmorphism Dark Mode:** Designed utilizing advanced `@tailwindcss/forms`, ultra-modern radial glows, CSS variables, and native UI feedback states.
- **Fault-Tolerant:** Includes a fully functional `admin/messages` (Command Center) page driven by Server Components capable of enduring backend downtimes gracefully.

### 🛡️ Enterprise Security (Laravel 13)
- **Invisible Honeypot Trap:** Rejects silent bot submissions capturing generic DOM-fillers and "fake data" Chrome extensions directly on the Node Layer via Zod.
- **Timestamp Velocity Guard:** Automatically identifies and quarantines submissions completed in under 3 seconds to neutralize brute-force scripts.
- **Active DNS/MX Email Validation:** Ensures users can only submit data from domains with actual, active email servers (RFC standards tracking).
- **XSS Purification Engine:** In-house service strips HTML and special characters before database persistence to stop cross-site scripting dead in its tracks.
- **Rate-Limiting Middleware:** Pre-configured with a strict `throttle:contact` (3 req/min) threshold against DDoS vectors.

---

## 📁 Repository Structure

```text
/
├── namow-api/            # Laravel 13 API Backend
│   ├── app/Http/Requests # Contains Security Form Requests
│   ├── app/Services      # Business Logic & Purification
│   └── database/         # SQLite DB & Migrations
│
├── namow-client/         # Next.js 15 Frontend
│   ├── src/app/contact   # End-User Secure Contact Form
│   ├── src/app/admin     # Admin "Command Center" Dashboard
│   └── src/components    # Reusable Tailwind Components
│
├── start-project.sh      # Native 1-Click Bootstrap Script
└── README.md
```

## 🚀 Getting Started

To initialize the entire stack simultaneously, run the included bootstrap shell script from the repository root:

```bash
chmod +x start-project.sh
./start-project.sh
```

### Alternatively (Manual Boot):

**1. Boot the API Engine:**
```bash
cd namow-api
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve --port=8000
```

**2. Boot the Client Interface:**
```bash
cd namow-client
npm install
npm run dev
```

## 🌐 Live Application Routes

Once the servers are booted up, you can access the completely isolated frontend application via your browser:

- **End-User Secure Form:** [http://localhost:3000/contact](http://localhost:3000/contact) 
  *(Test active network defenses, DNS validation, and honeypot mechanics here).*
- **Admin Command Center:** [http://localhost:3000/admin/messages](http://localhost:3000/admin/messages) 
  *(Review the securely decrypted submissions through a zero-latency internal server fetch).*

## 🔐 Penetration Testing / Quality Assurance

To verify the robust security configurations, attempt the following tests:
1. **The Extension Test**: Use a generic "Fake Form Filler" extension. The system will cleanly block it via `"Transmission rejected"`.
2. **The Velocity Test**: Attempt to submit the form under 3 seconds. The response will explicitly warn: `"We detected rapid submission behavior"`.
3. **The DNS Test**: Input a non-existent email domain (e.g. `test@test.com`). The pipeline will stall on DNS resolution and return `"The provided email domain does not exist"`.
