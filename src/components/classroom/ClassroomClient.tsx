"use client";

import React, { useRef, useState } from "react";
import { Code2, Eraser, PenTool, ShieldCheck, VideoOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ClassroomClient({
  bookingRef,
  subjectLabel,
  recordingAllowed,
}: {
  bookingRef: string;
  subjectLabel: string;
  recordingAllowed: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [code, setCode] = useState("# Shared Live Coding Pad\ndef solve(x):\n    return 3 * x + 5\n\nprint(solve(5))");

  const getPos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = getPos(e);
    ctx.strokeStyle = "#32D6FF";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    setDrawing(true);
  };

  const moveDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const clearBoard = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-navy-850 px-5 py-3">
        <div>
          <p className="font-display text-base font-bold text-ink">{subjectLabel}</p>
          <p className="font-mono text-[11px] text-quantum-cyan">Room {bookingRef}</p>
        </div>
        <Badge tone={recordingAllowed ? "amber" : "green"}>
          {recordingAllowed ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5" /> Recording Consented (90d expiry)
            </>
          ) : (
            <>
              <VideoOff className="h-3.5 w-3.5" /> Recording Disabled (Safeguarding Gate)
            </>
          )}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="qca-card space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold text-ink">
              <PenTool className="h-4 w-4 text-quantum-cyan" /> Maths &amp; Diagram Whiteboard
            </span>
            <Button variant="secondary" size="sm" onClick={clearBoard}>
              <Eraser className="h-3.5 w-3.5" /> Clear
            </Button>
          </div>
          <canvas
            ref={canvasRef}
            width={560}
            height={320}
            onMouseDown={startDraw}
            onMouseMove={moveDraw}
            onMouseUp={() => setDrawing(false)}
            onMouseLeave={() => setDrawing(false)}
            className="h-[300px] w-full cursor-crosshair rounded-xl border border-line bg-[#060f1d]"
          />
        </div>

        <div className="qca-card space-y-3 p-4">
          <span className="flex items-center gap-2 text-xs font-bold text-ink">
            <Code2 className="h-4 w-4 text-quantum-cyan" /> Shared Code Playground Pad
          </span>
          <textarea
            rows={14}
            className="qca-input font-mono text-xs leading-relaxed"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <p className="text-[11px] text-ink-faint">
            Adapter hook ready for LiveKit / Daily.co real-time WebRTC sync &amp; Zoom/Meet provisioning.
          </p>
        </div>
      </div>
    </div>
  );
}
