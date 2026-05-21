# DRiP Match

Creator recommendations on **Arbitrum** — Next.js, wagmi, RainbowKit, and a Solidity subscription registry.

## Getting Started

```shell
npm install
cp env.local.example .env.local
# Fill NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID, NEXT_PUBLIC_ALCHEMY_API_KEY, etc.
npm run setup          # Compile contracts + copy ABI
npm run contracts:deploy:sepolia   # Deploy (requires DEPLOYER_PRIVATE_KEY in .env)
# Set NEXT_PUBLIC_CONTRACT_ADDRESS in .env.local to the deployed address
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), connect a wallet on **Arbitrum Sepolia**, and subscribe to creators from the dashboard.

**Testnet ETH:** [Triangle Arbitrum Sepolia faucet](https://faucet.triangleplatform.com/arbitrum/sepolia)

## What's Included

- **Wallet connection** — RainbowKit + wagmi (Arbitrum One + Arbitrum Sepolia)
- **On-chain subscriptions** — `DripMatchRegistry` Solidity contract (max 50 per wallet)
- **Recommendations** — tag-overlap scoring from subscribed creators (`score-creators.ts`)
- **NFT taste profile** — Alchemy NFT API on Profile (display only)
- **Toast notifications** with Arbiscan links
- **Tailwind CSS v4** with light/dark mode

## Stack

| Layer          | Technology                          |
| -------------- | ----------------------------------- |
| Frontend       | Next.js 16, React 19, TypeScript    |
| Styling        | Tailwind CSS v4                     |
| Wallet / chain | wagmi v2, viem, RainbowKit          |
| Contract       | Hardhat, Solidity 0.8.24            |
| NFT data       | Alchemy NFT API (Arbitrum)          |

## Environment Variables

Copy [`env.local.example`](env.local.example) to `.env.local`:

| Variable | Purpose |
| -------- | ------- |
| `NEXT_PUBLIC_NETWORK` | `arbitrum-sepolia` (default) or `arbitrum` |
| `NEXT_PUBLIC_ARBITRUM_RPC_URL` | RPC for Sepolia |
| `NEXT_PUBLIC_CONTRACT_ADDRESS` | Deployed `DripMatchRegistry` address |
| `NEXT_PUBLIC_ALCHEMY_API_KEY` | NFT holdings on Profile |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect / RainbowKit |

Deploy uses `.env` with `DEPLOYER_PRIVATE_KEY` and `ARBITRUM_SEPOLIA_RPC_URL`.

## Project Structure

```
├── app/
│   ├── components/          # UI (creator-card, recommendation-engine, …)
│   ├── lib/
│   │   ├── contracts/       # ABI + contract address helper
│   │   ├── wagmi/           # wagmi + RainbowKit providers
│   │   ├── hooks/           # useUserRegistry, useRegistryActions, useTasteProfile
│   │   ├── nfts/            # fetchNFTs, tasteProfile
│   │   └── recommendations/ # score-creators (unchanged algorithm)
│   ├── dashboard/
│   └── profile/
├── contracts/
│   └── DripMatchRegistry.sol
├── hardhat.config.ts
└── scripts/
    ├── deploy.ts
    └── copy-abi.mjs
```

## Scripts

| Script | Description |
| ------ | ----------- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run contracts:compile` | Hardhat compile + copy ABI to app |
| `npm run contracts:deploy:sepolia` | Deploy to Arbitrum Sepolia |

## Contract

- `subscribeCreator(string creatorId)` / `unsubscribeCreator(string creatorId)`
- `getSubscriptions(address user)` → `string[]`
- No separate registry initialization (first subscribe writes on-chain)

## References

- [Ethereum developer docs](https://ethereum.org/developers/docs/)
- [Arbitrum docs](https://docs.arbitrum.io/)
- [Alchemy NFT API](https://docs.alchemy.com/reference/nft-api-quickstart)
