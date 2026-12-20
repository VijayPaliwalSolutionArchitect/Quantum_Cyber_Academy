"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    country: "GB",
    subjectInterest: "AI Engineering",
    learningLevel: "BEGINNER",
    preferredFormat: "UNDECIDED",
    intendedStart: "",
    message: "",
    consentGiven: false,
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Enquiry submitted successfully!");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="qca-feature text-center"
      >
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-quantum-green/40 bg-quantum-green/15 text-quantum-green">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-ink">Enquiry received!</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">{feedback}</p>
        <p className="mt-3 text-xs text-ink-faint">
          Saved directly into our local CRM pipeline (`NEW` stage) for Admin review.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => {
            setStatus("idle");
            setForm((f) => ({ ...f, message: "", intendedStart: "" }));
          }}
        >
          Send another enquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="qca-card space-y-5 p-7 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="qca-label" htmlFor="enq-name">Full Name *</label>
          <input
            id="enq-name"
            required
            className="qca-input"
            placeholder="Your name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
        </div>
        <div>
          <label className="qca-label" htmlFor="enq-email">Email Address *</label>
          <input
            id="enq-email"
            type="email"
            required
            className="qca-input"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="qca-label" htmlFor="enq-country">Country / Region</label>
          <select
            id="enq-country"
            className="qca-input"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
          >
            <option value="GB">United Kingdom</option>
            <option value="US">United States</option>
            <option value="AU">Australia</option>
            <option value="IN">India</option>
            <option value="OTHER">Other International</option>
          </select>
        </div>
        <div>
          <label className="qca-label" htmlFor="enq-subject">Subject Interest</label>
          <select
            id="enq-subject"
            className="qca-input"
            value={form.subjectInterest}
            onChange={(e) => setForm({ ...form, subjectInterest: e.target.value })}
          >
            <option>AI Engineering</option>
            <option>Python Programming</option>
            <option>Full-Stack / C# .NET</option>
            <option>Mathematics (School / GCSE / AP / HSC)</option>
            <option>Physics</option>
            <option>Chemistry / Biology</option>
            <option>Consciousness &amp; Philosophy</option>
            <option>Corporate / Team Training</option>
          </select>
        </div>
        <div>
          <label className="qca-label" htmlFor="enq-format">Preferred Format</label>
          <select
            id="enq-format"
            className="qca-input"
            value={form.preferredFormat}
            onChange={(e) => setForm({ ...form, preferredFormat: e.target.value })}
          >
            <option value="UNDECIDED">Not sure yet</option>
            <option value="RECORDED">Recorded course</option>
            <option value="ONE_TO_ONE">1-on-1 live mentoring</option>
            <option value="GROUP">Small-group cohort</option>
            <option value="CORPORATE">Corporate / Institutional</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="qca-label" htmlFor="enq-level">Current Level</label>
          <select
            id="enq-level"
            className="qca-input"
            value={form.learningLevel}
            onChange={(e) => setForm({ ...form, learningLevel: e.target.value })}
          >
            <option value="SCHOOL">School Learner (Under 18)</option>
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced / Professional</option>
          </select>
        </div>
        <div>
          <label className="qca-label" htmlFor="enq-start">Intended Start (Optional)</label>
          <input
            id="enq-start"
            className="qca-input"
            placeholder="e.g., January 2027, Next Term"
            value={form.intendedStart}
            onChange={(e) => setForm({ ...form, intendedStart: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="qca-label" htmlFor="enq-message">Learning Goals / Question *</label>
        <textarea
          id="enq-message"
          rows={4}
          required
          className="qca-input resize-y"
          placeholder="Tell us what you'd like to understand, build or prepare for..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-xs text-ink-secondary">
        <input
          type="checkbox"
          required
          checked={form.consentGiven}
          onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-line bg-navy-850 accent-quantum-cyan"
        />
        <span>
          I consent to Quantum Cyber Academy storing this enquiry so a mentor or advisor can reply.
          (If enquiring for a learner under 18, I confirm I am their parent or legal guardian.)
        </span>
      </label>

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 px-4 py-3 text-xs text-quantum-rose">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Submit Enquiry"}
      </Button>
    </form>
  );
}
