"use client";

import { useState, useEffect } from "react";
import CommandInput from "@/components/CommandInput";
import TypeLine from "@/components/TypeLine";
import { handleCommand } from "@/lib/commandHandler";
import useSystemLogs from "@/hooks/useSystemLogs";
import useStealthVault from "@/hooks/useStealthVault";
import { useWallet } from "@solana/wallet-adapter-react";
import TerminalFooter from "@/components/TerminalFooter";

export default function ShellPage() {
  const [lines, setLines] = useState<string[]>([]);
  const { clearLogs } = useSystemLogs();
  const { vault, addWallet } = useStealthVault();
  const { connected, publicKey } = useWallet();

  // Startup animation
  useEffect(() => {
    const intro = [
      "> initializing environment...",
      "> loading stealth modules...",
      "> syncing phantom relay grid...",
      "> ready.",
      "",
      "type 'help' to see available commands",
    ];

    let i = 0;
    const interval = setInterval(() => {
      setLines((prev) => [...prev, intro[i]]);
      i++;
      if (i === intro.length) clearInterval(interval);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // API exposed to commandHandler
  const api = {
    print: (msg: string) => {
      setLines((prev) => [...prev, msg]);
    },

    walletStatus: () => {
      if (!connected || !publicKey) {
        return api.print("> wallet not connected");
      }
      api.print("> wallet: " + publicKey.toBase58());
    },

    generateStealthWallet: () => {
      const pk = Math.random().toString(36).substring(2, 12);
      addWallet({ publicKey: pk, secretKey: "dummy" });
      api.print("> stealth wallet generated: " + pk);
    },

    listStealth: () => {
      if (vault.length === 0) return api.print("> no stealth wallets found");
      vault.forEach((w) => api.print("> " + w.publicKey));
    },

    inspectRoute: (name: string) => {
      api.print("> opening route inspector for: " + name);
      window.location.href = "/terminal/phantom_routes";
    },

    clearLogs: () => {
      clearLogs();
      api.print("> logs cleared");
    },

    runMix: (
      {
        amount,
        route,
        destination,
      }: {
        amount: number;
        route: string;
        destination: string;
      }
    ) => {
      import("@/lib/terminalMix").then(({ terminalMix }) => {
        terminalMix({
          amount,
          route,
          destination,
          api, // REQUIRED by terminalMix()
        });
      });
    },
  };

  const onCommand = (cmd: string) => {
    api.print("> " + cmd);
    handleCommand(cmd, api);
  };

  return (
    <div className="text-sm whitespace-pre font-mono">
      {`-------------------------------------------------
| PHANTOMZK // COMMAND SHELL                    |
-------------------------------------------------`}

      {lines.map((line, index) => (
        <TypeLine key={index} text={line} speed={5} />
      ))}

      <CommandInput onCommand={onCommand} />

      <TerminalFooter />
    </div>
  );
}
