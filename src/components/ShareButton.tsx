"use client";

import { Share2 } from "lucide-react";
import { useState, useEffect } from "react";

export function ShareButton() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2600);
    return () => clearTimeout(timer);
  }, [message]);

  async function share() {
    const url =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ||
      location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title: "Noor Qalam", url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Tautan disalin");
    } catch {
      window.prompt("Salin tautan Noor Qalam", url);
    }
  }
  return (
    <button type="button" onClick={share}>
      <Share2 size={17} aria-hidden="true" />
      Bagikan<span role="status">{message}</span>
    </button>
  );
}
