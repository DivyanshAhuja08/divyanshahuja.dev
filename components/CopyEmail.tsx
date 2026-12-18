"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage(email);
    }
  }

  return (
    <div className="copy-email">
      <button type="button" onClick={copy}>
        {message === "Email copied" ? <Check size={16} /> : <Copy size={16} />}
        Copy email
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
