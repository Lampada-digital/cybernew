import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { getDb } from "@/lib/mongodb";
import { loginSchema } from "@/lib/validators";
import { createSession, type Role } from "@/lib/auth";

export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const parsed = loginSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "E-mail ou senha inválidos." }, { status: 400 });
    const { email, password } = parsed.data;
    const db = await getDb();
    const user = await db.collection("users").findOne({ email, status: "active" });
    if (!user || typeof user.passwordHash !== "string" || !(await compare(password, user.passwordHash))) {
      return NextResponse.json({ error: "E-mail ou senha inválidos." }, { status: 401 });
    }
    const role = user.role as Role;
    await createSession({ id: user._id.toString(), name: user.name, email: user.email, role });
    const redirect = role === "admin" ? "/admin" : role === "student" ? "/aluno" : "/painel";
    return NextResponse.json({ ok: true, redirect });
  } catch {
    return NextResponse.json({ error: "Falha ao autenticar. Tente novamente." }, { status: 500 });
  }
}
