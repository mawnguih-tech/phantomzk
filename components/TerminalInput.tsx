"use client";

import { useState, KeyboardEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";

type TerminalInputProps = {
  onOutput: (value: string) => void;
};

export default function TerminalInput({ onOutput }: TerminalInputProps) {
  const [cmd, setCmd] = useState("");
  const router = useRouter();

  const execute = (value: string) => {
    const command = value.trim().toLowerCase();

    switch (command) {
      case "help":
        onOutput(
`available_commands:
  shell            -- return to main shell
  mix_ops          -- obfuscate a transaction
  shadow_wallet    -- generate stealth wallets
  phantom_routes   -- inspect routing grid
  sys_logs         -- view system activity
  clear            -- clear console`
        );
        break;

      case "shell":
        router.push("/terminal/shell");
        break;

      case "mix_ops":
        router.push("/terminal/mix_ops");
        break;

      case "shadow_wallet":
        router.push("/terminal/shadow_wallet");
        break;

      case "phantom_routes":
        router.push("/terminal/phantom_routes");
        break;

      case "sys_logs":
        router.push("/terminal/sys_logs");
        break;

      case "clear":
        onOutput("");
        break;

      default:
        onOutput(`command not found: ${command}`);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      execute(cmd);
      setCmd("");
    }
  };

  return (
    <div className="mt-4 text-neon font-mono">
      <span>{"> "}</span>
      <input
        autoFocus
        value={cmd}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setCmd(e.target.value)
        }
        onKeyDown={onKeyDown}
        className="bg-black outline-none caret-transparent text-neon w-64"
        spellCheck="false"
      />
      <span className="animate-pulse">_</span>
    </div>
  );
}
