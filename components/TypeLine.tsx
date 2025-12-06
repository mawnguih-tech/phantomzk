"use client";

import { useEffect, useState } from "react";

export default function TypeLine({ text = "", speed = 10 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!text || typeof text !== "string") {
      setDisplayed(""); 
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <div>{displayed}</div>;
}
