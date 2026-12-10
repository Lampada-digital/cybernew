import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
export const runtime="nodejs";
export async function GET() {
  try { const db=await getDb(); await db.command({ping:1}); return NextResponse.json({status:"ok",database:"connected"}); }
  catch { return NextResponse.json({status:"error",database:"unavailable"},{status:503}); }
}
