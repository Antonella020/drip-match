"use client";

import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useUserRegistry } from "../lib/hooks/use-user-registry";
import { useTasteProfile } from "../lib/hooks/use-taste-profile";
import { GridBackground } from "../components/grid-background";
import { AppHeader } from "../components/app-header";
import Link from "next/link";
import { ellipsify } from "../lib/explorer";

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const { registry, isLoading } = useUserRegistry();
  const {
    tasteProfile,
    isLoading: isTasteLoading,
    isError: isTasteError,
    error: tasteError,
  } = useTasteProfile();

  if (!isConnected) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <GridBackground />
        <div className="relative z-10 max-w-md space-y-4">
          <h1 className="text-3xl font-bold">Connect your wallet</h1>
          <p className="text-muted">
            You need to connect your wallet to view your profile.
          </p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  const subscriptions = registry?.subscriptions ?? [];
  const isActive = subscriptions.length > 0;

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GridBackground />

      <div className="relative z-10">
        <AppHeader showDashboard />

        <main className="mx-auto max-w-2xl px-6 py-12 space-y-12">
          <section className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl shadow-xl">
                👤
              </div>
              <div>
                <h1 className="text-3xl font-bold">
                  {ellipsify(address ?? "", 6)}
                </h1>
                <p className="text-muted">Arbitrum wallet</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-medium text-muted">Status</p>
                <p className="mt-1 text-2xl font-bold">
                  {isActive ? "Active" : "No subscriptions yet"}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-medium text-muted">Subscriptions</p>
                <p className="mt-1 text-2xl font-bold">{subscriptions.length}</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold">Active Subscriptions</h2>
            {isLoading ? (
              <div className="h-24 animate-pulse rounded-2xl bg-accent" />
            ) : subscriptions.length ? (
              <div className="space-y-2">
                {subscriptions.map((id) => (
                  <div
                    key={id}
                    className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold">
                        {id[0]?.toUpperCase()}
                      </div>
                      <span className="font-medium">@{id}</span>
                    </div>
                    <Link
                      href="/dashboard"
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Manage
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border p-8 text-center text-muted">
                No active subscriptions. Go to the dashboard to find creators!
              </div>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold">Your NFT Taste</h2>
            <p className="text-sm text-muted">
              Derived from your Arbitrum NFT holdings via Alchemy (display only —
              recommendations still use on-chain subscriptions).
            </p>
            {isTasteLoading ? (
              <div className="h-32 animate-pulse rounded-2xl bg-accent" />
            ) : isTasteError ? (
              <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
                {tasteError instanceof Error
                  ? tasteError.message
                  : "Could not load NFT taste profile. Check NEXT_PUBLIC_ALCHEMY_API_KEY."}
              </div>
            ) : tasteProfile && tasteProfile.totalNfts > 0 ? (
              <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
                <p className="text-sm text-muted">
                  {tasteProfile.totalNfts} NFT
                  {tasteProfile.totalNfts === 1 ? "" : "s"} analyzed
                </p>
                {tasteProfile.categories.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Top categories
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tasteProfile.categories.slice(0, 6).map((cat) => (
                        <span
                          key={cat.id}
                          className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                          {cat.label} ({cat.score})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {tasteProfile.topCollections.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Top collections
                    </p>
                    <ul className="space-y-1 text-sm">
                      {tasteProfile.topCollections.map((c) => (
                        <li key={c.name} className="flex justify-between">
                          <span>{c.name}</span>
                          <span className="text-muted">{c.count}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {tasteProfile.sampleHoldings.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {tasteProfile.sampleHoldings.map((nft) => (
                      <div
                        key={`${nft.contractAddress}-${nft.tokenId}`}
                        className="rounded-lg border border-border overflow-hidden"
                      >
                        {nft.imageUrl ? (
                          <img
                            src={nft.imageUrl}
                            alt={nft.name}
                            className="aspect-square w-full object-cover"
                          />
                        ) : (
                          <div className="aspect-square bg-accent flex items-center justify-center text-[10px] text-muted p-2 text-center">
                            {nft.name}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border p-8 text-center text-muted">
                No NFTs found on this network for your wallet.
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
