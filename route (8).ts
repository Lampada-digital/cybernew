import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { getDb } from "@/lib/mongodb";
import { registerSchema } from "@/lib/validators";
import { createSession } from "@/lib/auth";

export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const parsed = registerSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Confira nome, e-mail e senha (mínimo 10 caracteres)." }, { status: 400 });
    const { name, email, password } = parsed.data;
    const db = await getDb();
    const users = db.collection("users");
    await users.createIndex({ email: 1 }, { unique: true });
    if (await users.findOne({ email })) return NextResponse.json({ error: "Este e-mail já está cadastrado." }, { status: 409 });
    const passwordHash = await hash(password, 12);
    const result = await users.insertOne({
      name, email, passwordHash, role: "student", status: "active",
      createdAt: new Date(), updatedAt: new Date()
    });
    await createSession({ id: result.insertedId.toString(), name, email, role: "student" });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Não foi possível concluir o cadastro. Verifique a conexão com o banco." }, { status: 500 });
  }
}
