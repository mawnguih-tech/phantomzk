"use client";

import { useEffect, useState } from "react";

export type StealthWallet = {
  publicKey: string;
  secretKey: string; // base64 string
};

export default function useStealthVault() {
  const [vault, setVault] = useState<StealthWallet[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("phantomzk_stealth_vault");
    if (saved) setVault(JSON.parse(saved));
  }, []);

  const saveVault = (data: StealthWallet[]) => {
    setVault(data);
    localStorage.setItem(
      "phantomzk_stealth_vault",
      JSON.stringify(data)
    );
  };

  const addWallet = (wallet: StealthWallet) => {
    saveVault([...vault, wallet]);
  };

  const removeWallet = (publicKey: string) => {
    saveVault(vault.filter((w) => w.publicKey !== publicKey));
  };

  const clearVault = () => saveVault([]);

  return { vault, addWallet, removeWallet, clearVault };
}
