"use client";

import { useEffect, useState } from "react";

export type LogEntry = {
  ts: string;      // timestamp
  msg: string;     // message content
};

export default function useSystemLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Load saved logs
  useEffect(() => {
    const saved = localStorage.getItem("phantomzk_logs");
    if (saved) setLogs(JSON.parse(saved));
  }, []);

  // Save logs
  const saveLogs = (data: LogEntry[]) => {
    setLogs(data);
    localStorage.setItem("phantomzk_logs", JSON.stringify(data));
  };

  const addLog = (msg: string) => {
    const entry = {
      ts: new Date().toLocaleTimeString(),
      msg,
    };
    saveLogs([...logs, entry]);
  };

  const clearLogs = () => saveLogs([]);

  return { logs, addLog, clearLogs };
}
