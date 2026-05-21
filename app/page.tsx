"use client";

import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { GridBackground } from "./components/grid-background";
import { ThemeToggle } from "./components/theme-toggle";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  const { isConnected } = useAccount();

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <GridBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <span className="text-2xl font-black tracking-tighter">DRIP MATCH</span>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <ConnectButton chainStatus="icon" showBalance={false} />
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-4xl space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9]"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                DISCOVER YOUR <br />
                <span className="text-primary italic">PERFECT</span> CREATORS
              </motion.h1>
              <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                The ultimate recommendation engine for creators on Arbitrum.
                Subscribe to your favorite builders, artists, and protocols with
                a single click.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {isConnected ? (
                <Link
                  href="/dashboard"
                  className="rounded-2xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-[0_20px_50px_-10px_rgba(99,102,241,0.5)] transition-all hover:scale-105 active:scale-95"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <p className="text-sm font-medium text-muted uppercase tracking-widest">
                    Connect to start matching
                  </p>
                  <ConnectButton />
                </div>
              )}
              <a
                href="https://docs.arbitrum.io/"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-border bg-card px-8 py-4 text-lg font-bold transition-all hover:bg-accent"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none overflow-hidden opacity-20">
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] right-[10%] h-64 w-64 rounded-full bg-primary/30 blur-[100px]"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
                rotate: [0, -5, 0],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[10%] left-[10%] h-80 w-80 rounded-full bg-secondary/30 blur-[120px]"
            />
          </div>
        </main>

        <footer className="mx-auto w-full max-w-6xl px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-12">
            <div className="space-y-4">
              <h4 className="font-bold uppercase text-xs tracking-widest text-muted">
                Protocol
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Contract
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase text-xs tracking-widest text-muted">
                Ecosystem
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary">
                    Arbitrum
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    DRiP
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Superteam
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase text-xs tracking-widest text-muted">
                Company
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4 text-right">
              <span className="text-2xl font-black tracking-tighter">
                DRIP MATCH
              </span>
              <p className="text-xs text-muted-foreground">
                © 2026 Drip Match Inc. <br /> Built on Arbitrum.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
