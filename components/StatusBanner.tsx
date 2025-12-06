"use client";

import { useEffect, useState } from "react";

export default function StatusBanner() {
  const [nodes, setNodes] = useState(12);
  const [status, setStatus] = useState("STABLE");

  // Random micro-fluctuations for immersion
  useEffect(() => {
    const interval = setInterval(() => {
      // slight random node fluctuation
      const change = Math.random() > 0.8 ? (Math.random() > 0.5 ? 1 : -1) : 0;
      setNodes((n) => Math.max(8, Math.min(20, n + change)));

      // rare instability spikes
      if (Math.random() > 0.97) {
        setStatus("SCANNING…");
        setTimeout(() => setStatus("STABLE"), 1000);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-xs mb-3 opacity-80 font-mono text-neon flex gap-6">
      <span>[ relay_grid: ONLINE ]</span>
      <span>[ stealth_nodes: {nodes} ACTIVE ]</span>
      <span>[ status: {status} ]</span>
    </div>
  );
}
