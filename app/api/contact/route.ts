import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

// Rate limit sederhana di memori (cukup untuk portofolio)
const hits = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

// Hilangkan baris baru agar aman dipakai di subjek email
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Coba lagi nanti." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Request tidak valid" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data tidak valid" },
      { status: 400 }
    );
  }

  const { name, email, message } = parsed.data;

  // Rahasia hanya dibaca di server, tidak pernah dikirim ke browser
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Kontak: RESEND_API_KEY atau CONTACT_TO_EMAIL belum diatur");
    return NextResponse.json(
      { error: "Layanan pesan belum tersedia. Silakan kirim lewat email." },
      { status: 500 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portofolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Pesan portofolio dari ${oneLine(name)}`,
        text: `Nama: ${oneLine(name)}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Kontak: Resend gagal", res.status, detail);
      return NextResponse.json(
        { error: "Pesan gagal dikirim. Coba lagi nanti." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("Kontak: kesalahan jaringan ke Resend", err);
    return NextResponse.json(
      { error: "Pesan gagal dikirim. Coba lagi nanti." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}