"use client";

import { useEffect, useState } from "react";

export default function RouteGrid({ route }: { route: string }) {
  const [grid, setGrid] = useState<string[]>([]);

  // Generate randomized grid
  const generateGrid = () => {
    const rows = 6;
    const cols = 18;
    const g: string[] = [];

    for (let r = 0; r < rows; r++) {
      let line = "";
      for (let c = 0; c < cols; c++) {
        const rand = Math.random();
        if (rand > 0.92) line += "●";
        else if (rand > 0.75) line += "○";
        else line += " ";
      }
      g.push(line);
    }

    return g;
  };

  // Animate grid every 1.5s
  useEffect(() => {
    const update = () => setGrid(generateGrid());
    update();
    const interval = setInterval(update, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-neon whitespace-pre text-sm">
      <div>
{`╔══ PHANTOM ROUTE GRID ═════════════════════╗`}
      </div>

      {grid.map((row, i) => (
        <div key={i}>{`║  ${row.padEnd(35)}║`}</div>
      ))}

      <div>
{`╚════════════════════════════════════════════╝`}
      </div>

      <br />

      <div>{"> route: " + route.toUpperCase()}</div>
      <div>{"> depth: " + (route === "vanta" ? 9 : route === "cipher" ? 6 : 4) + " hops"}</div>
      <div>{"> latency: " + (route === "vanta" ? "312ms" : route === "cipher" ? "189ms" : "96ms")}</div>
      <div>{"> anonymity_index: " + (route === "vanta" ? "98%" : route === "cipher" ? "94%" : "88%")}</div>
    </div>
  );
}
