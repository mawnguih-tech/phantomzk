"use client";

import { useState } from "react";
import { Keypair } from "@solana/web3.js";
import useStealthVault from "@/hooks/useStealthVault";
import TypeLine from "@/components/TypeLine";
import TerminalFooter from "@/components/TerminalFooter";

type ShadowWallet = {
  publicKey: string;
  secretKey: string;
};

type PrivateKeyMap = {
  [pubkey: string]: boolean;
};

export default function ShadowWalletPage() {
  const { vault, addWallet, removeWallet, clearVault } = useStealthVault();

  // typed states
  const [generated, setGenerated] = useState<ShadowWallet | null>(null);
  const [showPrivateKeys, setShowPrivateKeys] = useState<PrivateKeyMap>({});

  const generate = () => {
    const kp = Keypair.generate();
    const publicKey = kp.publicKey.toBase58();
    const secretKey = Buffer.from(kp.secretKey).toString("base64");

    const wallet = { publicKey, secretKey };
    setGenerated(wallet);
    addWallet(wallet);
  };

  const togglePrivate = (pubkey: string) => {
    setShowPrivateKeys((prev) => ({
      ...prev,
      [pubkey]: !prev[pubkey],
    }));
  };

  return (
    <div className="text-sm whitespace-pre">

      <TypeLine
        text={`-------------------------------------------------
| PHANTOMZK // SHADOW WALLET GENERATOR           |
-------------------------------------------------`}
      />

      <br />

      <button
        onClick={generate}
        className="px-4 py-1 border border-neon text-neon hover:shadow-neon"
      >
        generate_wallet
      </button>

      {generated && (
        <>
          <br />
          <TypeLine text={`> generated:`} />
          <div className="ml-4">
            <div className="text-neon">pub: {generated.publicKey}</div>
            <div className="text-gray-500">priv: (hidden)</div>
          </div>
        </>
      )}

      <br />
      <br />

      <TypeLine text={`> stealth_vault:`} />

      {vault.length === 0 && (
        <div className="text-gray-600 ml-4">empty</div>
      )}

      {vault.map((w) => (
        <div
          key={w.publicKey}
          className="mt-3 ml-4 border-l border-neon pl-3 pb-2"
        >
          <div className="text-neon">pub: {w.publicKey}</div>

          {/* PRIVATE KEY */}
          <div className="text-gray-400">
            priv:{" "}
            {showPrivateKeys[w.publicKey] ? (
              <span className="text-red-400">{w.secretKey}</span>
            ) : (
              <span className="text-red-700/40">[hidden]</span>
            )}
          </div>

          {/* BUTTONS */}
          <div className="flex gap-2 mt-2">
            <button
              className="px-2 py-0 border border-neon text-neon hover:bg-neon hover:text-black"
              onClick={() => navigator.clipboard.writeText(w.publicKey)}
            >
              copy_pub
            </button>

            <button
              className="px-2 py-0 border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
              onClick={() => navigator.clipboard.writeText(w.secretKey)}
            >
              copy_priv
            </button>

            <button
              className="px-2 py-0 border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black"
              onClick={() => togglePrivate(w.publicKey)}
            >
              {showPrivateKeys[w.publicKey] ? "hide_priv" : "show_priv"}
            </button>

            <button
              className="px-2 py-0 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black"
              onClick={() => removeWallet(w.publicKey)}
            >
              delete
            </button>
          </div>
        </div>
      ))}

      {vault.length > 0 && (
        <button
          onClick={clearVault}
          className="mt-4 px-3 py-1 border border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
        >
          clear_vault
        </button>
      )}

      <TerminalFooter />
    </div>
  );
}
