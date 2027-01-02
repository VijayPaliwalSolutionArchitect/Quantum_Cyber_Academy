import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  deleteQcaSecret,
  getQcaMaskedSettings,
  QCA_SECRET_KEYS,
  updateQcaSettings,
  type QcaSecretKey,
} from "@/lib/settings-vault";

function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Quantum Cyber Academy — Admin Runtime Settings & Encrypted Secrets API.
 * Strictly guarded by ADMIN role and same-origin CSRF check on mutations; never returns plaintext keys.
 */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden: ADMIN required." }, { status: 403 });
  return NextResponse.json(getQcaMaskedSettings());
}

export async function PATCH(req: NextRequest) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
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

export async function DELETE(req: NextRequest) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden: ADMIN required." }, { status: 403 });

  const body = await req.json().catch(() => null);
  const key = (body as { key?: unknown } | null)?.key;
  if (typeof key !== "string" || !(QCA_SECRET_KEYS as readonly string[]).includes(key)) {
    return NextResponse.json({ error: "Invalid secret key name." }, { status: 400 });
  }

  const view = deleteQcaSecret(key as QcaSecretKey);
  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "RUNTIME_SETTINGS_SECRET_REVOKED",
      entityType: "SETTINGS_VAULT",
      entityId: "global",
      details: JSON.stringify({ revokedKey: key }),
    },
  });
  return NextResponse.json(view);
}
