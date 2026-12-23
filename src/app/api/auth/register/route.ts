import { NextResponse } from "next/server";
import { and, desc, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { smsCodes, users } from "@/db/schema";
import { createSession, hashPassword, normalizeUzPhone } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = normalizeUzPhone(String(body.phone || ""));
    const code = String(body.code || "").trim();
    const password = String(body.password || "");

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Ismingizni kiriting (kamida 2 ta harf)." },
        { status: 400 }
      );
    }
    if (!phone) {
      return NextResponse.json(
        { error: "Telefon raqami notoʻgʻri." },
        { status: 400 }
      );
    }
    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json(
        { error: "6 xonali SMS kodni kiriting." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Parol kamida 6 ta belgidan iborat boʻlishi kerak." },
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
        { error: "Bu telefon raqami allaqachon roʻyxatdan oʻtgan." },
        { status: 409 }
      );
    }

    const nowIso = new Date().toISOString();
    const validCodes = await db
      .select()
      .from(smsCodes)
      .where(
        and(
          eq(smsCodes.phone, phone),
          eq(smsCodes.code, code),
          eq(smsCodes.used, false),
          gt(smsCodes.expiresAt, nowIso)
        )
      )
      .orderBy(desc(smsCodes.id))
      .limit(1);

    if (validCodes.length === 0) {
      return NextResponse.json(
        { error: "SMS kod notoʻgʻri yoki muddati tugagan." },
        { status: 400 }
      );
    }

    await db
      .update(smsCodes)
      .set({ used: true })
      .where(eq(smsCodes.id, validCodes[0].id));

    const [createdUser] = await db
      .insert(users)
      .values({
        name,
        phone,
        passwordHash: hashPassword(password),
        createdAt: nowIso,
      })
      .returning({
        id: users.id,
        name: users.name,
        phone: users.phone,
      });

    await createSession(createdUser.id);

    return NextResponse.json({ user: createdUser }, { status: 201 });
  } catch (err) {
    console.error("POST /api/auth/register error:", err);
    return NextResponse.json(
      { error: "Roʻyxatdan oʻtishda xatolik yuz berdi." },
      { status: 500 }
    );
  }
}
