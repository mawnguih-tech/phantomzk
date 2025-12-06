"use client";

import useSystemLogs from "@/hooks/useSystemLogs";
import { useEffect, useRef } from "react";
import TerminalFooter from "@/components/TerminalFooter";

export default function SystemLogsPage() {
  const { logs, addLog, clearLogs } = useSystemLogs();
  const logRef = useRef<HTMLDivElement>(null);

  // Auto-scroll down when new logs appear
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  // Auto-generate ambient logs every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const ambient = [
        "phantom node heartbeat: OK",
        "relay grid synchronized",
        "monitoring stealth vectors...",
        "network drift nominal",
        "cipher engine idle",
      ];

      const msg = ambient[Math.floor(Math.random() * ambient.length)];
      addLog(msg);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-sm">

      <div className="whitespace-pre mb-3">
        -------------------------------------------------
        | PHANTOMZK // SYSTEM LOGS                      |
        -------------------------------------------------
      </div>

      {/* Log container */}
      <div
        ref={logRef}
        className="h-[500px] overflow-y-auto border border-neon p-3"
      >
        {logs.map((entry, i) => (
          <div key={i} className="text-neon mb-1">
            [{entry.ts}] {entry.msg}
          </div>
        ))}
      </div>

      <button
        onClick={clearLogs}
        className="mt-3 px-3 py-1 border border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
      >
        clear_logs
      </button>
<TerminalFooter />
    </div>
  );
}
