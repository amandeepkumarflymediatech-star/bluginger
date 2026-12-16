import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import type { BookingRow, EnquiryRow } from "@/lib/cms";
import { ensureSchema, getPool, isMysqlConfigured, querySafe } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookings =
    (await querySafe<BookingRow[]>(
      `SELECT * FROM table_bookings ORDER BY created_at DESC LIMIT 100`
    )) ?? [];
  const enquiries =
    (await querySafe<EnquiryRow[]>(
      `SELECT * FROM contact_enquiries ORDER BY created_at DESC LIMIT 100`
    )) ?? [];

  return NextResponse.json({ bookings, enquiries });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    await ensureSchema();
    const body = await request.json();
    const id = Number(body?.id);
    const status = body?.status;
    if (!Number.isFinite(id) || !["pending", "confirmed", "cancelled"].includes(status)) {
      return NextResponse.json({ error: "Invalid booking status" }, { status: 400 });
    }
    await getPool().query(`UPDATE table_bookings SET status = ? WHERE id = ?`, [
      status,
      id,
    ]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update booking" },
      { status: 500 }
    );
  }
}
