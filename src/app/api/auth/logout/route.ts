import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth";

export async function POST() {
  try {
    await destroySession();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/auth/logout error:", err);
    return NextResponse.json(
      { error: "Chiqishda xatolik yuz berdi." },
      { status: 500 }
    );
  }
}
