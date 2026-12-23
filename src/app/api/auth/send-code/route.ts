import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { smsCodes, users } from "@/db/schema";
import { normalizeUzPhone, sendSmsVerification } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = normalizeUzPhone(String(body.phone || ""));

    if (!phone) {
      return NextResponse.json(
        { error: "Telefon raqami notoʻgʻri. Masalan: +998 90 123 45 67" },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.phone, phone))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Bu telefon raqami allaqachon roʻyxatdan oʻtgan. Tizimga kiring." },
        { status: 409 }
      );
    }

    const code = String(crypto.randomInt(100000, 999999));
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 5 * 60 * 1000).toISOString();

    await db.insert(smsCodes).values({
      phone,
      code,
      expiresAt,
      used: false,
      createdAt: now.toISOString(),
    });

    const smsResult = await sendSmsVerification(phone, code);

    return NextResponse.json({
      ok: true,
      phone,
      deliveredVia: smsResult.deliveredVia,
      demoCode: smsResult.demoCode,
    });
  } catch (err) {
    console.error("POST /api/auth/send-code error:", err);
    return NextResponse.json(
      { error: "SMS kod yuborishda xatolik yuz berdi." },
      { status: 500 }
    );
  }
}
