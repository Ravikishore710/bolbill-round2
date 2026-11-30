# BolBill — Voice-First Billing & WhatsApp Approval OS

BolBill is a working Round 2 prototype built for India's independent repair workshops (two-wheeler garages, AC & appliance repair, mobile/laptop service benches, and electrical shops).

Instead of typing SKUs with greasy hands or scribbling disputed paper *kacha* bills, a mechanic speaks parts and rates in Hinglish, attaches before/after photo proof, sends a regional-language WhatsApp approval slip with a zero-fee UPI QR, and closes evening Khata and technician labour splits in one tap.

---

## Quick Start (One Command with Docker)

No API keys or `.env` file are required to start and test the entire application.

~~~bash
docker compose up --build
~~~

Once running, open **http://localhost:3000** in your browser.

### Run Locally Without Docker (Optional)

~~~bash
npm install
npm run dev
~~~

Then open **http://localhost:3000**.

---

## What You Can Test Right Now

1. **Multi-Trade Workshop Templates:** Switch between *Two-Wheeler Garage*, *AC & Appliance*, *Mobile & Laptop*, and *Electrical & Motor*—each loaded with authentic spare parts, technicians, and bay jobs.
2. **Hinglish Voice-to-Bill Engine:** Tap the mic (uses browser Web Speech API with automatic simulated fallback) or click sample Hinglish phrases like *"Clutch plate kit 650 aur motul 10W30 engine oil 480 daal do"*. The local parser splits clauses, extracts rates, and tags `PART` vs. `LABOUR`.
3. **Caller-ID & Live Bay Queue:** Trigger **Simulate Incoming Call** to see a returning customer's job card open with past visit history and repeat-visit alerts.
4. **Editable Ledger + Forgotten Consumables:** Adjust quantities, edit rates inline, toggle `PART`/`LABOUR`, apply GST (18%) or shop discounts, and recover small ₹60–₹240 consumables in one tap.
5. **5-Language WhatsApp Approval Slip & UPI QR:** Switch the customer slip live between **English, Hindi, Telugu, Tamil, and Marathi**, upload custom photo proof, copy formatted WhatsApp text, and preview a deterministic UPI QR.
6. **Connected Day Close Khata & Mechanic Splits:** Approve a slip and mark it **UPI Paid** or **Cash Paid**—then open **Day Close** and **Mechanic Split** to see real-time reconciliation and technician commission payouts update immediately.
7. **Pricing & Monthly Recovery Calculator:** Estimate how much unbilled leakage a workshop recovers under BolBill's ₹7/working-day sachet plan.

---

## Environment Variables

BolBill boots cleanly with **zero secret keys**. Optional variables for Finale cloud integrations (WhatsApp Cloud API / Sarvam Indic STT) are documented in `.env.example`.

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS v4, Lucide Icons
- **Voice & NLP:** Browser Web Speech API + Custom Client-Side Multi-Clause Hinglish Parser
- **Containerization:** Docker (`node:20-slim`) + `docker-compose.yml` serving on port `3000`
