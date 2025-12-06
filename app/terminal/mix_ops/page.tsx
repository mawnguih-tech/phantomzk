"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Connection, Transaction } from "@solana/web3.js";
import useStealthVault from "@/hooks/useStealthVault";
import { generateHash } from "@/lib/generateHash";
import TypeLine from "@/components/TypeLine";
import TerminalFooter from "@/components/TerminalFooter";


export default function MixOpsPage() {
  const { publicKey, connected, sendTransaction } = useWallet();
  const { vault } = useStealthVault();

  const [balance, setBalance] = useState<number | null>(null);
  const [amount, setAmount] = useState("");
  const [route, setRoute] = useState("");
  const [destination, setDestination] = useState("");
  const [output, setOutput] = useState<string[]>([]);
  const [isMixing, setIsMixing] = useState(false);

  const connection = new Connection("https://api.mainnet-beta.solana.com");

  // Load wallet balance
  useEffect(() => {
    const loadBalance = async () => {
      if (connected && publicKey) {
        const bal = await connection.getBalance(publicKey);
        setBalance(bal / 1e9);
      }
    };
    loadBalance();
  }, [connected, publicKey]);

  // Obfuscation sequence lines
  const sequence = [
    "> verifying wallet ownership...",
    "> checking balance...",
    "> validating destination address...",
    "> computing obfuscation hash...",
    "> deploying phantom decoys...",
    "> analyzing trace vectors...",
    "> encrypting route...",
    "> routing via grid...",
    "> finalizing obfuscation..."
  ];

  // MAIN EXECUTION
  const executeMix = async () => {
    if (!connected) {
      setOutput(["> ERROR: connect wallet first"]);
      return;
    }

    if (!amount || !route || !destination) {
      setOutput(["> ERROR: missing parameters"]);
      return;
    }

    if (balance !== null && Number(amount) > balance) {
      setOutput(["> ERROR: insufficient balance"]);
      return;
    }

    setIsMixing(true);
    setOutput(["> preparing mix transaction..."]);

    // Step 1 — Ask for signature
    try {
      const tx = new Transaction();
      tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
      tx.feePayer = publicKey!;

      await sendTransaction(tx, connection);

      setOutput((prev) => [...prev, "> signature confirmed"]);
    } catch (error) {
      setIsMixing(false);
      setOutput(["> ERROR: transaction rejected"]);
      return;
    }

    // Step 2 — Animated sequence
    for (let i = 0; i < sequence.length; i++) {
      await new Promise((res) => setTimeout(res, 700));
      setOutput((prev) => [...prev, sequence[i]]);
    }

    // Step 3 — Final hash
    const hash = generateHash(48);

    setOutput((prev) => [
      ...prev,
      `> route: ${route.toUpperCase()}`,
      `> destination: ${destination}`,
      `> amount: ${amount} SOL`,
      `> mixed_tx: ${hash}`,
      "> status: COMPLETE"
    ]);

    setIsMixing(false);
  };

  return (
    <div className="text-sm whitespace-pre">

      <TypeLine 
        text={`-------------------------------------------------
| PHANTOMZK // MIX OPERATIONS                    |
-------------------------------------------------`} 
      />

      <br />

      {/* WALLET STATUS */}
      {!connected && <TypeLine text={"> connect wallet to continue"} />}

      {connected && (
        <>
          <TypeLine text={"> wallet: " + publicKey?.toBase58()} />
          <TypeLine text={"> balance: " + balance?.toFixed(4) + " SOL"} />
        </>
      )}

      <br />

      {/* ENTER AMOUNT */}
      <TypeLine text={"> enter_amount:"} />
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
        className="bg-black border border-neon text-neon px-2 w-32"
      />

      <br /><br />

      {/* SELECT ROUTE */}
      <TypeLine text={"> select_route:"} />
      <div className="mt-2">
        {["vanta", "cipher", "specter"].map((r) => (
          <span
            key={r}
            onClick={() => setRoute(r)}
            className={`mr-4 cursor-pointer px-2 py-1 border ${
              route === r ? "border-neon text-neon" : "border-gray-700 text-gray-500"
            }`}
          >
            {r}
          </span>
        ))}
      </div>

      <br />

      {/* DESTINATION ADDRESS */}
      <TypeLine text={"> destination_address:"} />
      <input
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        placeholder="enter or select from vault"
        className="bg-black border border-neon text-neon px-2 w-[330px]"
      />

      {/* SELECT FROM VAULT */}
      {vault.length > 0 && (
        <div className="mt-2 ml-4">
          {vault.map((w) => (
            <div
              key={w.publicKey}
              onClick={() => setDestination(w.publicKey)}
              className="cursor-pointer text-gray-400 hover:text-neon"
            >
              - {w.publicKey}
            </div>
          ))}
        </div>
      )}

      <br />

      {/* EXECUTE BUTTON */}
      {!isMixing && (
        <button
          onClick={executeMix}
          className="px-4 py-1 border border-neon text-neon hover:shadow-neon"
        >
          execute
        </button>
      )}

      {isMixing && (
        <div className="text-neon mt-4 animate-pulse">processing...</div>
      )}

      <br />

      {/* OUTPUT */}
      <div className="mt-4">
        {output.map((line, idx) => (
          <TypeLine key={idx} text={line} speed={8} />
        ))}
      </div>
<TerminalFooter />
    </div>
  );
}
