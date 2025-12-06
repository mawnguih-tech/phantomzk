"use client";

import { asciiLogo } from "@/lib/asciiLogo";
import Typewriter from "@/components/Typewriter";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-black text-neon p-6 font-mono select-none">
      <pre className="text-neon text-sm mb-6 whitespace-pre">
        {asciiLogo}
      </pre>

      <Typewriter
        lines={[
          "> initializing ghost protocols...",
          "> loading phantom drivers...",
          "> establishing secure channel...",
          "> ready.",
          "",
          "click 'launch' to continue _"
        ]}
      />

      <button
        onClick={() => router.push("/terminal/shell")}
        className="mt-6 inline-block text-neon hover:text-white hover:shadow-neon transition-all duration-200 cursor-pointer"
      >
        launch
      </button>
    </main>
  );
}
