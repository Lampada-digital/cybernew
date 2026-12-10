import Link from "next/link";
import { getDb } from "@/lib/mongodb";
export const dynamic = "force-dynamic";
export default async function CoursesPage() {
  let courses: { _id: unknown; title: string; category?: string; description?: string; workload?: number }[]=[];
  try { const db=await getDb(); courses=await db.collection("courses").find({status:"published"}).sort({createdAt:-1}).toArray() as typeof courses; } catch {}
  return <><header className="container nav"><Link className="brand" href="/">CYBER <span>ACADEMY</span></Link><Link className="btn secondary" href="/login">Entrar</Link></header><main className="container"><div className="eyebrow">CATÁLOGO ACADÊMICO</div><h1 style={{fontSize:42,marginTop:12}}>Nossas formações</h1><p className="muted">Conhecimento para desenvolver novas competências.</p>{courses.length?<div className="grid" style={{marginTop:30}}>{courses.map(c=><article className="card" key={String(c._id)}><div className="eyebrow">{c.category||"Curso"}</div><h2>{c.title}</h2><p className="muted">{c.description}</p><p className="muted">{c.workload?`${c.workload} horas`:"Online"}</p><Link className="btn" href="/cadastro">Quero me inscrever</Link></article>)}</div>:<div className="card" style={{marginTop:30}}><h2>Catálogo em preparação</h2><p className="muted">As formações serão publicadas pela administração da Cyber Academy.</p></div>}</main></>;
}
