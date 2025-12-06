import "./globals.css";
import "@solana/wallet-adapter-react-ui/styles.css";

import { SolanaWalletProvider } from "@/components/WalletProvider";
import GhostFog from "@/components/GhostFog";
import StatusBanner from "@/components/StatusBanner";
import TerminalFooter from "@/components/TerminalFooter";
import { ReactNode } from "react";

export const metadata = {
  title: "PhantomZK Terminal",
  description: "Zero-UI Privacy Console for Solana",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-neon font-mono relative overflow-hidden">

        {/* Background layers */}
        <GhostFog />
        <div className="phantom-bg"></div>

        {/* Main UI */}
        <div className="relative z-20 px-4 py-4">
          <SolanaWalletProvider>
            <StatusBanner />
            {children}
          </SolanaWalletProvider>
        </div>

      </body>
    </html>
  );
}
