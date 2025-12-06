"use client";

import { ReactNode, useState } from "react";
import TabBar from "@/components/TabBar";
import TerminalInput from "@/components/TerminalInput";

export default function TerminalLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [output, setOutput] = useState("");

  return (
    <div className="min-h-screen bg-black text-terminalText p-4 font-mono">
      <TabBar />

      <div className="mt-4 border border-neon p-4 shadow-neon">

        {/* Page content */}
        {children}

        {/* Shared output from commands */}
        {output && (
          <pre className="text-neon mt-4 whitespace-pre text-sm">{output}</pre>
        )}

        {/* Terminal input */}
        <TerminalInput onOutput={setOutput} />
      </div>
    </div>
  );
}
