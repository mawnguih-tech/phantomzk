"use client";

import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";

export default function ConnectWalletButton() {
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();

  const shortAddress = publicKey
    ? publicKey.toBase58().slice(0, 4) +
      "..." +
      publicKey.toBase58().slice(-4)
    : "";

  return (
    <button
      type="button"
      onClick={() => setVisible(true)}
      className="
        border border-neon 
        px-4 py-1 
        font-mono text-neon 
        shadow-neon 
        transition-all 
        hover:shadow-[0_0_12px_#5AF8D3] 
        hover:border-[#5AF8D3] 
        hover:text-[#5AF8D3]
        bg-black
      "
    >
      {connected ? shortAddress : "connect_wallet"}
    </button>
  );
}
