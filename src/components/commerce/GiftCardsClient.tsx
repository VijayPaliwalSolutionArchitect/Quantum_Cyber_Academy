"use client";

import React, { useState } from "react";
import { CheckCircle2, Gift, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";

export function GiftCardsClient() {
  const [lookupCode, setLookupCode] = useState("QCA-GIFT-DEMO50");
  const [found, setFound] = useState<{ code: string; balanceMinor: number; currency: string; status: string } | null>(null);
  const [lookupErr, setLookupErr] = useState("");
  const [createCurr, setCreateCurr] = useState<CurrencyCode>("GBP");
  const [createAmt, setCreateAmt] = useState(50);
  const [recipient, setRecipient] = useState("");
  const [created, setCreated] = useState<string | null>(null);

  const checkCard = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupErr("");
    setFound(null);
    const res = await fetch(`/api/gift-cards/${encodeURIComponent(lookupCode.trim())}`);
    const data = await res.json();
    if (!res.ok) setLookupErr(data.error || "Not found.");
    else setFound(data.giftCard);
  };

  const issueCard = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/gift-cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currency: createCurr, amountMinor: createAmt * 100, recipient }),
    });
    const data = await res.json();
    if (res.ok && data.giftCard) setCreated(data.giftCard.code);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form onSubmit={checkCard} className="qca-card space-y-4 p-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <Search className="h-5 w-5 text-quantum-cyan" /> Check Gift Card Balance
        </h2>
        <input className="qca-input font-mono uppercase" value={lookupCode} onChange={(e) => setLookupCode(e.target.value)} />
        <Button type="submit" variant="secondary">Check Balance</Button>
        {lookupErr && <p className="text-xs text-quantum-rose">{lookupErr}</p>}
        {found && (
          <div className="rounded-xl border border-quantum-green/35 bg-quantum-green/10 p-4 text-xs">
            <p className="font-mono font-bold text-quantum-green">{found.code} · {found.status}</p>
            <p className="mt-1 text-base font-extrabold text-ink">
              Balance: {formatMoney(found.balanceMinor, found.currency as CurrencyCode)}
            </p>
          </div>
        )}
      </form>

      <form onSubmit={issueCard} className="qca-card space-y-4 p-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <Gift className="h-5 w-5 text-quantum-amber" /> Issue Sandbox Gift Card
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <select className="qca-input" value={createCurr} onChange={(e) => setCreateCurr(e.target.value as CurrencyCode)}>
            <option value="GBP">GBP (£)</option>
            <option value="USD">USD ($)</option>
            <option value="AUD">AUD (A$)</option>
            <option value="INR">INR (₹)</option>
          </select>
          <input type="number" min={10} max={2000} className="qca-input" value={createAmt} onChange={(e) => setCreateAmt(Number(e.target.value))} />
        </div>
        <input className="qca-input" placeholder="Recipient name (optional)" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
        <Button type="submit" variant="primary">Create Gift Card</Button>
        {created && (
          <p className="flex items-center gap-2 text-xs text-quantum-green">
            <CheckCircle2 className="h-4 w-4" /> Created: <code className="font-mono font-bold">{created}</code>
          </p>
        )}
      </form>
    </div>
  );
}
