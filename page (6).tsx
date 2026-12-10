import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";
export const dynamic = "force-dynamic";
export default async function StudentPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "student" && user.role !== "admin") redirect("/painel");
  return <><header className="container nav"><Link className="brand" href="/">CYBER <span>ACADEMY</span></Link><LogoutButton/></header><main className="container"><div className="eyebrow">ÁREA DO ALUNO</div><h1 style={{fontSize:42,marginTop:12}}>Olá, {user.name.split(" ")[0]}.</h1><p className="muted">Bem-vindo ao seu ambiente de aprendizagem.</p><div className="grid" style={{marginTop:30}}><div className="card"><div className="eyebrow">MINHA FORMAÇÃO</div><div className="stat">0</div><p className="muted">Cursos ativos</p></div><div className="card"><div className="eyebrow">APRENDIZAGEM</div><div className="stat">0%</div><p className="muted">Progresso geral</p></div><div className="card"><div className="eyebrow">CONQUISTAS</div><div className="stat">0</div><p className="muted">Certificados emitidos</p></div></div><section style={{marginTop:35}} className="card"><h2>Próximos passos</h2><p className="muted">Explore o catálogo e conheça as formações disponíveis na Cyber Academy.</p><Link className="btn" href="/cursos">Ver catálogo de cursos</Link></section></main></>;
}
