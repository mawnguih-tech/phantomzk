"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ConnectWalletButton from "./ConnectWalletButton";

const tabs = [
  { name: "shell", path: "/terminal/shell" },
  { name: "mix_ops", path: "/terminal/mix_ops" },
  { name: "shadow_wallet", path: "/terminal/shadow_wallet" },
  { name: "phantom_routes", path: "/terminal/phantom_routes" },
  { name: "sys_logs", path: "/terminal/sys_logs" }
];

export default function TabBar() {
  const pathname = usePathname();

  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-4">
        {tabs.map((t) => {
          const active = pathname.includes(t.path);

          return (
            <Link
              key={t.name}
              href={t.path}
              className={`px-3 py-1 border ${
                active ? "border-neon text-neon shadow-neon" : "border-gray-700 text-gray-500"
              }`}
            >
              {t.name}
            </Link>
          );
        })}
      </div>

      {/* Wallet button on right side */}
      <ConnectWalletButton />
    </div>
  );
}
