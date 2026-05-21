"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { PropsWithChildren } from "react";
import { Web3Provider } from "../lib/wagmi/provider";

export function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <Web3Provider>
        {children}
        <Toaster position="bottom-right" richColors />
      </Web3Provider>
    </ThemeProvider>
  );
}
