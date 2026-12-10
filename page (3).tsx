import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
export default async function GenericPanel() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "admin") redirect("/admin");
  if (user.role === "student") redirect("/aluno");
  return <main className="container"><div className="card"><h1 style={{fontSize:34}}>Painel {user.role}</h1><p className="muted">O ambiente deste departamento será ativado na próxima etapa.</p></div></main>;
}
