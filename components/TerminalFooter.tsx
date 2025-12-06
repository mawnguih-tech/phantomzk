"use client";

export default function TerminalFooter() {
  return (
    <div className="text-xs mt-6 mb-2 opacity-70 font-mono whitespace-pre select-none flex flex-col gap-1">

{`-------------------------------------------------
 PhantomZK Terminal v0.9.7  |  build: stable
-------------------------------------------------`}

      <div className="flex gap-6 mt-1 text-neon">

        {/* Docs */}
        <a
          href="/docs"
          className="hover:text-white transition-colors duration-200"
        >
          [ docs ]
        </a>

        {/* Twitter */}
        <a
          href="https://x.com/PhantomZkSol"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors duration-200"
        >
          [ twitter ]
        </a>

        {/* Telegram */}
        <a
          href="https://t.me/phantomzk"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors duration-200"
        >
          [ telegram ]
        </a>
      </div>

{`-------------------------------------------------`}
    </div>
  );
}
