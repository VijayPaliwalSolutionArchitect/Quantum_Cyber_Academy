import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getQcaMaskedSettings, QCA_SECRET_KEYS, updateQcaSettings, type QcaSecretKey } from "@/lib/settings-vault";

/**
 * Quantum Cyber Academy — Admin Runtime Settings & Encrypted Secrets API.
 * Strictly guarded by ADMIN role; never returns plaintext keys.
 */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden: ADMIN required." }, { status: 403 });
  return NextResponse.json(getQcaMaskedSettings());
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden: ADMIN required." }, { status: 403 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid payload." }, { status: 400 });

  const secrets: Partial<Record<QcaSecretKey, string>> = {};
  const changedKeys: string[] = [];
  if (body.secrets && typeof body.secrets === "object") {
    for (const k of QCA_SECRET_KEYS) {
      const val = (body.secrets as Record<string, unknown>)[k];
      if (typeof val === "string" && val.trim().length > 0) {
        secrets[k] = val.trim();
        changedKeys.push(`secret.${k}`);
      }
    }
  }
  if (body.fixed && typeof body.fixed === "object") {
    changedKeys.push(...Object.keys(body.fixed).map((k) => `fixed.${k}`));
  }

  const view = updateQcaSettings(body.fixed, secrets);
  if (changedKeys.length > 0) {
    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: "RUNTIME_SETTINGS_UPDATED",
        entityType: "SETTINGS_VAULT",
        entityId: "global",
        details: JSON.stringify({ changedKeys }),
      },
    });
  }
  return NextResponse.json(view);
}
