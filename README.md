# ☕ Web3 Coffee DApp

## 📘 Project Overview
A **minimal, full-stack Web3 application** consisting of:
- A **Solidity smart contract** deployed on a local Ethereum fork
- A **pure HTML + JavaScript frontend** powered by **Ethers.js**
- Seamless **MetaMask wallet integration**

Users can buy virtual coffees for the creator using ETH, check the contract balance, and the owner can withdraw funds.

---

## 🎯 Core Features & UI Mapping

| Button | Contract Function | Description |
|--------|-------------------|-----------|
| 🔗 **Connect** | — | Connect MetaMask wallet and display account |
| ☕ **Buy Coffee** | `buyCoffee()` | Send ETH + optional message to support the creator |
| 💰 **Get Balance** | `getBalance()` | View total ETH in the contract |
| 🏧 **Withdraw** | `withdraw()` *(owner-only)* | Transfer all funds to contract owner |

---

## 🧱 Tech Stack

| Layer                  | Technology                  |
|------------------------|-----------------------------|
| **Smart Contract**     | Solidity (^0.8.20)          |
| **Frontend**           | HTML, CSS, Vanilla JS       |
| **Blockchain Library** | [Ethers.js](https://ethers.org/) (v6) |
| **Wallet**             | MetaMask                    |
| **Local Chain**        | Foundry Anvil               |
| **Dev Server**         | Vite (via `pnpm vite`)      |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`)
- [Foundry](https://book.getfoundry.sh/getting-started/installation) (`curl -L https://foundry.paradigm.xyz | bash`)
- MetaMask browser extension

---

### Step-by-Step Setup

1. **Clone & Install**
   ```bash
   git clone <your-repo-url>
   cd web3-coffee-dapp
   pnpm install

2. **Run**
   ```bash
    anvil --load-state fundme-anvil.json //chain
    pnpm vite //frontend
