# 🏦 YieldVault (DeFi Staking Protocol)

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Tech: Foundry](https://img.shields.io/badge/Tech-Foundry_Solidity-black)
![Frontend: RainbowKit](https://img.shields.io/badge/Frontend-RainbowKit_Wagmi-blue)
![Network: Sepolia](https://img.shields.io/badge/Network-Sepolia_Testnet-purple)

A full-stack DeFi Protocol allowing users to stake ETH into a secure Smart Contract Vault.
It demonstrates the complete dApp architecture: **Solidity Backend** (Foundry) + **Reactive Frontend** (Next.js/Wagmi).

## ⚡ The Problem
Many DeFi tutorials focus only on the frontend (using existing contracts) or only on the backend (CLI).
To build a real product, an engineer must bridge the gap: writing the contract, deploying it, and building the UI that interacts with it securely.

## 💡 The Solution
**YieldVault** is an end-to-end dApp that:
1.  **Secures Assets:** Uses a Solidity Smart Contract with `ReentrancyGuard` and Checks-Effects-Interactions pattern.
2.  **Manages State:** Tracks user deposits and total liquidity on-chain.
3.  **Seamless UX:** Provides a one-click Deposit/Withdraw interface via RainbowKit.

## 🛠️ Architecture Stack
- **Frontend:** Next.js 15 (App Router), TailwindCSS, Lucide React
- **Identity & State:** RainbowKit, Wagmi v2, TanStack Query
- **Smart Contract:** Solidity 0.8.26, Foundry (Anvil/Cast), OpenZeppelin
- **Infrastructure:** Alchemy RPC (Sepolia)

## 📦 Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/brainwash2/alchemy-yield-aggregator.git
    cd alchemy-yield-aggregator
    ```

2.  **Install Dependencies**
    *Note: Using legacy-peer-deps to resolve React 19 & Wagmi dependencies.*
    ```bash
    npm install --legacy-peer-deps
    ```

3.  **Environment Setup**
    Create `.env.local`:
    ```bash
    # Alchemy API Key (Required for WalletConnect/RainbowKit providers)
    NEXT_PUBLIC_ALCHEMY_API_KEY=your_api_key_here
    ```

4.  **Run Locally**
    ```bash
    npm run dev
    ```

## 🧪 Usage Guide

*   **Connect Wallet:** Click the top-right button to connect via MetaMask (RainbowKit).
*   **Deposit ETH:** Switch network to **Sepolia Testnet**. Enter an amount (e.g., 0.01 ETH) and click "Deposit".
*   **Withdraw:** Click "Withdraw" to retrieve your funds from the Vault contract.
*   **Verification:** Watch your "Staked Balance" update automatically after the transaction confirms on-chain.

---
*Built as Project #6 of the Web3 Architecture Series.*