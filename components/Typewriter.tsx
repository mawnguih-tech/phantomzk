"use client";

import { useState, useEffect } from "react";

export default function Typewriter({ lines }: { lines: string[] }) {
  const [output, setOutput] = useState<string[]>([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      if (index < lines.length) {
        setOutput((prev) => [...prev, lines[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [lines]);

  return (
    <pre className="text-neon text-sm whitespace-pre">
      {output.join("\n")}
    </pre>
  );
}
