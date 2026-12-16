import { NextResponse } from "next/server";
import { incrementBlogViewCount } from "@/lib/cms";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const viewCount = await incrementBlogViewCount(slug);
  return NextResponse.json({ ok: true, view_count: viewCount });
}
