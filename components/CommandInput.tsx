"use client";

import { useState, KeyboardEvent, ChangeEvent } from "react";

type CommandInputProps = {
  onCommand: (cmd: string) => void;
};

export default function CommandInput({ onCommand }: CommandInputProps) {
  const [cmd, setCmd] = useState("");

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && cmd.trim() !== "") {
      onCommand(cmd.trim());
      setCmd("");
    }
  };

  return (
    <div className="mt-4 flex items-center">
      <span className="text-neon mr-2">{` > `}</span>

      <input
        className="flex-1 bg-black text-neon border-b border-neon outline-none"
        value={cmd}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setCmd(e.target.value)}
        onKeyDown={handleKey}
        spellCheck="false"
        autoFocus
      />
    </div>
  );
}
