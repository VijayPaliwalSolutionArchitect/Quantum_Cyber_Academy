"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, CheckCircle2, Plus, Trash2, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDateInTz } from "@/lib/utils";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

interface TutorBooking {
  id: string;
  bookingRef: string;
  subjectLabel: string;
  studentName: string;
  studentEmail: string;
  learningObjective: string;
  startAtUtc: string;
  studentTimezone: string;
  durationMins: number;
  status: string;
  meetingUrl: string | null;
  attendanceStatus: string | null;
  feedbackSummary: string | null;
}

interface AvailabilityRule {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  timezone: string;
  isSample: boolean;
}

export function TutorWorkspaceClient({
  mentorName,
  bookings,
  rules,
}: {
  mentorName: string;
  bookings: TutorBooking[];
  rules: AvailabilityRule[];
}) {
  const router = useRouter();
  const [newRule, setNewRule] = useState({
    dayOfWeek: 2,
    startTime: "10:00",
    endTime: "13:00",
    timezone: "Europe/London",
  });
  const [activeFeedbackId, setActiveFeedbackId] = useState<string | null>(null);
  const [meetingDraft, setMeetingDraft] = useState<Record<string, string>>({});
  const [fbDraft, setFbDraft] = useState({ summary: "", strengths: "", nextSteps: "" });
  const [msg, setMsg] = useState("");

  const addRule = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/tutor/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRule),
    });
    if (res.ok) {
      setMsg("Availability window added.");
      router.refresh();
    }
  };

  const deleteRule = async (id: string) => {
    await fetch(`/api/tutor/availability?id=${id}`, { method: "DELETE" });
    router.refresh();
  };

  const saveMeeting = async (bookingId: string) => {
    const meetingUrl = meetingDraft[bookingId] ?? "";
    const res = await fetch(`/api/tutor/bookings/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ meetingUrl }),
    });
    if (res.ok) {
      setMsg("Meeting link updated.");
      router.refresh();
    }
  };

  const submitFeedback = async (bookingId: string) => {
    const res = await fetch(`/api/tutor/bookings/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: "COMPLETED",
        attendanceStatus: "PRESENT",
        feedback: fbDraft,
      }),
    });
    if (res.ok) {
      setActiveFeedbackId(null);
      setFbDraft({ summary: "", strengths: "", nextSteps: "" });
      setMsg("Session completed & feedback sent to student.");
      router.refresh();
    }
  };

  return (
    <div className="space-y-8">
      {msg && (
        <div className="flex items-center gap-2 rounded-xl border border-quantum-green/40 bg-quantum-green/10 px-4 py-3 text-xs text-quantum-green">
          <CheckCircle2 className="h-4 w-4" />
          <span>{msg}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Bookings */}
        <section className="space-y-4 lg:col-span-8">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <Video className="h-5 w-5 text-quantum-cyan" />
            Live Sessions ({bookings.length})
          </h2>

          {bookings.length === 0 ? (
            <div className="qca-card p-8 text-center text-sm text-ink-muted">
              No sessions booked for {mentorName} yet.
            </div>
          ) : (
            bookings.map((b) => (
              <div key={b.id} className="qca-card space-y-4 p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Badge tone={b.status === "COMPLETED" ? "green" : "cyan"}>{b.status}</Badge>
                    <h3 className="mt-2 font-display text-lg font-bold text-ink">{b.subjectLabel}</h3>
                    <p className="text-xs text-ink-secondary">
                      {b.studentName} ({b.studentEmail}) · Ref {b.bookingRef}
                    </p>
                    <p className="mt-1 font-mono text-xs text-quantum-cyan">
                      {formatDateInTz(b.startAtUtc, "Europe/London", {
                        weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
                      })}{" "}
                      Europe/London
                    </p>
                    <p className="mt-2 text-xs text-ink-muted">
                      <strong>Objective:</strong> {b.learningObjective}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-line/70 pt-4">
                  <input
                    className="qca-input max-w-sm text-xs"
                    placeholder="https://meet.google.com/..."
                    defaultValue={b.meetingUrl ?? ""}
                    onChange={(e) => setMeetingDraft({ ...meetingDraft, [b.id]: e.target.value })}
                  />
                  <Button variant="secondary" size="sm" onClick={() => saveMeeting(b.id)}>
                    Save Meeting Link
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActiveFeedbackId(activeFeedbackId === b.id ? null : b.id)}
                  >
                    {b.feedbackSummary ? "Update Feedback" : "Complete & Post Feedback"}
                  </Button>
                </div>

                {activeFeedbackId === b.id && (
                  <div className="space-y-3 rounded-xl border border-line bg-navy-900/70 p-4">
                    <textarea
                      rows={2}
                      className="qca-input text-xs"
                      placeholder="Session summary *"
                      value={fbDraft.summary}
                      onChange={(e) => setFbDraft({ ...fbDraft, summary: e.target.value })}
                    />
                    <input
                      className="qca-input text-xs"
                      placeholder="Key strengths observed"
                      value={fbDraft.strengths}
                      onChange={(e) => setFbDraft({ ...fbDraft, strengths: e.target.value })}
                    />
                    <input
                      className="qca-input text-xs"
                      placeholder="Recommended next steps & practice"
                      value={fbDraft.nextSteps}
                      onChange={(e) => setFbDraft({ ...fbDraft, nextSteps: e.target.value })}
                    />
                    <Button variant="primary" size="sm" onClick={() => submitFeedback(b.id)}>
                      Publish Feedback to Student
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </section>

        {/* Availability Manager */}
        <aside className="space-y-4 lg:col-span-4">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <Calendar className="h-5 w-5 text-quantum-cyan" />
            Weekly Availability
          </h2>

          <div className="qca-card space-y-2.5 p-5">
            {rules.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-line bg-navy-900/60 px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-bold text-ink">
                    {DAYS[r.dayOfWeek]}{" "}
                    {r.isSample && <span className="text-[10px] text-amber-300">(sample)</span>}
                  </p>
                  <p className="font-mono text-quantum-cyan">
                    {r.startTime}–{r.endTime} · {r.timezone}
                  </p>
                </div>
                <button
                  onClick={() => deleteRule(r.id)}
                  aria-label="Remove window"
                  className="rounded p-1 text-ink-faint hover:text-quantum-rose"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            <form onSubmit={addRule} className="mt-4 space-y-2.5 border-t border-line pt-4">
              <p className="text-xs font-bold text-ink">Add Recurring Window</p>
              <select
                className="qca-input text-xs"
                value={newRule.dayOfWeek}
                onChange={(e) => setNewRule({ ...newRule, dayOfWeek: Number(e.target.value) })}
              >
                {DAYS.map((d, i) => (
                  <option key={d} value={i}>{d}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="time"
                  className="qca-input text-xs"
                  value={newRule.startTime}
                  onChange={(e) => setNewRule({ ...newRule, startTime: e.target.value })}
                />
                <input
                  type="time"
                  className="qca-input text-xs"
                  value={newRule.endTime}
                  onChange={(e) => setNewRule({ ...newRule, endTime: e.target.value })}
                />
              </div>
              <Button type="submit" variant="secondary" size="sm" className="w-full">
                <Plus className="h-3.5 w-3.5" /> Add Window
              </Button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
