"use client";

import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { RecommendationEngine } from "../components/recommendation-engine";
import { GridBackground } from "../components/grid-background";
import { AppHeader } from "../components/app-header";
import { getContractAddress } from "../lib/contracts/address";

export default function DashboardPage() {
  const { isConnected } = useAccount();
  const contractAddress = getContractAddress();

  if (!isConnected) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <GridBackground />
        <div className="relative z-10 max-w-md space-y-4">
          <h1 className="text-3xl font-bold">Connect your wallet</h1>
          <p className="text-muted">
            You need to connect your wallet to access the dashboard and manage
            your subscriptions.
          </p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GridBackground />

      <div className="relative z-10">
        <AppHeader showProfile />

        <main className="mx-auto max-w-6xl px-6 py-12 space-y-12">
          {!contractAddress && (
            <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
              Set <code className="font-mono">NEXT_PUBLIC_CONTRACT_ADDRESS</code>{" "}
              in <code className="font-mono">.env.local</code> after deploying to
              Arbitrum Sepolia.
            </div>
          )}
          <RecommendationEngine />
        </main>
      </div>
    </div>
  );
}
