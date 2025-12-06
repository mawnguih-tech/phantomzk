"use client";

import { useState } from "react";
import RouteGrid from "@/components/RouteGrid";
import TerminalFooter from "@/components/TerminalFooter";

export default function PhantomRoutes() {
  const [route, setRoute] = useState("vanta");

  return (
    <div className="text-sm whitespace-pre font-mono">

      {`-------------------------------------------------
| PHANTOMZK // ROUTE INSPECTION                 |
-------------------------------------------------`}

      <br />

      {/* ROUTE SELECTOR */}
      <div className="mb-4">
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

      {/* VISUALIZER */}
      <RouteGrid route={route} />
<TerminalFooter />
    </div>
  );
}
