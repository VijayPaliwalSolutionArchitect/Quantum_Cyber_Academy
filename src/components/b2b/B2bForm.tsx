"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function B2bForm() {
  const [form, setForm] = useState({
    orgName: "",
    orgType: "CORPORATE",
    contactName: "",
    contactEmail: "",
    seatCount: 15,
    country: "GB",
    focusArea: "AI Engineering & Agents",
    notes: "",
  });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/b2b", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, seatCount: Number(form.seatCount) }),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) setMsg(data.message);
  };

  if (msg) {
    return (
      <div className="qca-feature p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-quantum-green" />
        <h2 className="mt-4 font-display text-2xl font-bold text-ink">Request Logged</h2>
        <p className="mt-2 text-sm text-ink-secondary">{msg}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="qca-card space-y-4 p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required className="qca-input" placeholder="School / Company Name *" value={form.orgName} onChange={(e) => setForm({ ...form, orgName: e.target.value })} />
        <select className="qca-input" value={form.orgType} onChange={(e) => setForm({ ...form, orgType: e.target.value })}>
          <option value="CORPORATE">Corporate / Engineering Team</option>
          <option value="SCHOOL">School / Academy</option>
          <option value="UNIVERSITY">University Department</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input required className="qca-input" placeholder="Contact Name *" value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
        <input required type="email" className="qca-input" placeholder="Work Email *" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <input type="number" min={5} max={5000} className="qca-input" placeholder="Seats" value={form.seatCount} onChange={(e) => setForm({ ...form, seatCount: Number(e.target.value) })} />
        <select className="qca-input" value={form.focusArea} onChange={(e) => setForm({ ...form, focusArea: e.target.value })}>
          <option>AI Engineering &amp; Agents</option>
          <option>Generative AI for Teams</option>
          <option>C# / .NET Architecture</option>
          <option>School STEM Cohort</option>
        </select>
        <select className="qca-input" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
          <option value="GB">United Kingdom</option>
          <option value="US">United States</option>
          <option value="AU">Australia</option>
          <option value="IN">India</option>
        </select>
      </div>
      <textarea rows={3} className="qca-input" placeholder="Goals, preferred dates, PO/invoicing or SSO needs..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      <Button type="submit" variant="primary" size="lg" disabled={busy}>
        <Send className="h-4 w-4" /> Request Multi-Seat Proposal
      </Button>
    </form>
  );
}
