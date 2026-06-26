# BizLedger – Micro-Merchant Credit & Cash Flow Tracker

An offline-first, high-fidelity progressive local ledger console tailored for small-scale micro-merchants and informal businesses to monitor real-time immediate cash flow records and manage decentralized micro-lending states safely from any device.

---

## 📌 The Real-World Problem

In emerging economic ecosystems and local retail structures, micro-merchants (such as small kiosk owners, distributors, and independent vendors) routinely provide short-term micro-credit lines ("on-account" purchases or *duka* debts) to trust-verified neighborhood entities. Despite the high velocity of these micro-transactions, small business operators face distinct operational obstacles:

1. **The Paper-Ledger Trap:** Lifetime credit balances, installment records, and cash incoming tallies are traditionally documented on physical notebooks or receipt papers. These manual registries are highly vulnerable to physical deterioration, loss, miscalculation, or fire.
2. **Connectivity Friction:** Traditional cloud-reliant accounting software fails in localized operational areas with intermittent, expensive, or completely offline internet environments. Merchants cannot risk computational gaps due to broken web hook calls when committing entries at point-of-sale.
3. **Obscured Outstanding Risk:** Without structural data aggregation, merchants find it difficult to quickly gauge their active cash liquidity versus outstanding exposure, making debt collections tedious and delayed.

---

## 💡 The Solution

**BizLedger** solves this fragmentation by offering an adaptive, single-viewport dark terminal that functions seamlessly entirely offline. It provides an immediate software alternative to traditional ledger books by anchoring structured transactions directly to local browser engines:

* **Zero-Latency Offline-First Architecture:** Eliminates network requests from the core ledger logic loop. Transactions are parsed, signed locally, and persisted securely using the browser's hardware storage sandbox.
* **Instant Risk Visibility:** Consolidates all micro-transaction entries into distinct Key Performance Indicators (Total Volume, Cash Received, and Outstanding Credit Risk), giving vendors instant visibility into liquidity profiles.
* **Granular Customer Dossiers:** Automatically maps complex transactional chains into an aggregated **Customer Matrix Profile Registry** to track lifetime customer values and manage outstanding debts.
* **Interoperable Data Portability:** Bridges localized operations with global systems via a one-click CSV compilation module, letting vendors easily export records for deep analysis or financial archiving.

---

## 🚀 Key Architectural Features

* **Dual-View Console Routing:** Toggle smoothly between the real-time Transaction Input Desk and the Customer Matrix Registry without page-refresh overheads.
* **Real-time Live-Filtering and Search Query Engine:** Quickly locate specific customer entries and slice balance records by active debt or immediate cash states.
* **Responsive Fluid Design Grid:** Built with a clean Tailwind CSS dark theme designed to fit beautifully on any screen size—from smartphones on the shop floor to desktop monitors in the office.
* **Standalone Portability:** Built on a decoupled Frontend stack (`Vite` + `React` + `Tailwind CSS`), ensuring the engine runs fast and smoothly with zero external backend infrastructure required.

---

## 🛠️ Technical Stack & Dependencies

* **Core UI Framework:** React 18 (Functional Architecture with Hooks)
* **Build Pipeline Engine:** Vite
* **Style Preprocessor:** Tailwind CSS (via PostCSS compiling)
* **Icon Framework:** Lucide React
* **State Orchestration:** React Context API

---

## 📦 Local Installation & Setup

Make sure you have [Node.js](https://nodejs.org/) installed on your machine before starting.

1. **Clone the Repository:**
   ```bash
   git clone [https://github.com/yourusername/bizledger.git](https://github.com/yourusername/bizledger.git)
   cd bizledger