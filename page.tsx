import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { LogoutButton } from "@/components/logout-button";
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/painel");
  const db = await getDb();
  const [students,courses,users] = await Promise.all([
    db.collection("users").countDocuments({role:"student"}),
    db.collection("courses").countDocuments(),
    db.collection("users").countDocuments()
  ]);
  return <><header className="container nav"><Link className="brand" href="/">CYBER <span>ACADEMY</span></Link><LogoutButton/></header><main className="container"><div className="eyebrow">ADMINISTRAÇÃO INSTITUCIONAL</div><h1 style={{fontSize:42,marginTop:12}}>Painel administrativo</h1><p className="muted">Olá, {user.name}. Visão geral da instituição.</p><div className="grid" style={{marginTop:30}}><div className="card"><div className="eyebrow">USUÁRIOS</div><div className="stat">{users}</div><p className="muted">Contas cadastradas</p></div><div className="card"><div className="eyebrow">ALUNOS</div><div className="stat">{students}</div><p className="muted">Alunos ativos</p></div><div className="card"><div className="eyebrow">CURSOS</div><div className="stat">{courses}</div><p className="muted">Cursos cadastrados</p></div></div><section className="card" style={{marginTop:25}}><h2>Módulos da plataforma</h2><p className="muted">Esta primeira versão estabelece autenticação, perfis e indicadores básicos. O gerenciamento completo de cursos, matrículas, financeiro e secretaria será implementado nas próximas entregas.</p></section></main></>;
}
