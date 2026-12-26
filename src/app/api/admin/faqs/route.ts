import { NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { getAdminSession } from "@/lib/auth";
import { getAllFaqsAdmin, invalidateCmsCache } from "@/lib/cms";
import { ensureSchema, getPool, isMysqlConfigured } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured.", faqs: [] }, { status: 503 });
  }
  try {
    const faqs = await getAllFaqsAdmin();
    return NextResponse.json({ faqs });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load FAQs" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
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
    const pageRoute = String(body?.page_route || "/").trim() || "/";
    const question = String(body?.question || "").trim();
    const answer = String(body?.answer || "").trim();
    const sortOrder = Number(body?.sort_order ?? 0);
    const isActive = body?.is_active === false || body?.is_active === 0 ? 0 : 1;

    if (!question || !answer) {
      return NextResponse.json(
        { error: "Question and answer are required." },
        { status: 400 }
      );
    }

    const [res] = await getPool().query<ResultSetHeader>(
      `INSERT INTO faqs (page_route, question, answer, sort_order, is_active) VALUES (?, ?, ?, ?, ?)`,
      [pageRoute, question, answer, Number.isFinite(sortOrder) ? sortOrder : 0, isActive]
    );
    invalidateCmsCache("faqs:");
    return NextResponse.json({ ok: true, id: res.insertId });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create FAQ" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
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
    const pageRoute = String(body?.page_route || "/").trim() || "/";
    const question = String(body?.question || "").trim();
    const answer = String(body?.answer || "").trim();
    const sortOrder = Number(body?.sort_order ?? 0);
    const isActive = body?.is_active === false || body?.is_active === 0 ? 0 : 1;

    if (!Number.isFinite(id) || !question || !answer) {
      return NextResponse.json(
        { error: "Valid FAQ ID, question, and answer are required." },
        { status: 400 }
      );
    }

    await getPool().query(
      `UPDATE faqs SET page_route = ?, question = ?, answer = ?, sort_order = ?, is_active = ? WHERE id = ?`,
      [pageRoute, question, answer, Number.isFinite(sortOrder) ? sortOrder : 0, isActive, id]
    );
    invalidateCmsCache("faqs:");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update FAQ" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!Number.isFinite(id)) {
      return NextResponse.json({ error: "Valid FAQ id query param is required." }, { status: 400 });
    }
    await getPool().query(`DELETE FROM faqs WHERE id = ?`, [id]);
    invalidateCmsCache("faqs:");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete FAQ" },
      { status: 500 }
    );
  }
}
