import Link from "next/link";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export default async function Home() {
  let courses: { _id: unknown; title: string; category?: string; description?: string; workload?: number }[] = [];
  try {
    const db = await getDb();
    courses = await db.collection("courses").find({ status: "published" }).sort({ createdAt: -1 }).limit(6).toArray() as typeof courses;
  } catch { /* A home page still renders while Atlas is being configured. */ }

  return <><header className="container nav"><Link className="brand" href="/">CYBER <span>ACADEMY</span></Link><nav style={{display:"flex",gap:18,alignItems:"center"}}><Link href="/cursos">Cursos</Link><Link href="/login">Entrar</Link><Link className="btn" href="/cadastro">Começar agora</Link></nav></header>
  <main className="container"><section style={{maxWidth:760,padding:"45px 0 60px"}}><div className="eyebrow">EST. 2022 · EDUCAÇÃO · TECNOLOGIA</div><h1 style={{marginTop:18}}>Conhecimento que transforma. <span style={{color:"var(--teal)"}}>Carreiras que evoluem.</span></h1><p className="muted" style={{fontSize:18,lineHeight:1.7}}>Uma experiência de aprendizagem digital com estrutura acadêmica, formação prática e tecnologia para preparar você para o futuro.</p><div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:28}}><Link className="btn" href="/cursos">Explorar cursos</Link><Link className="btn secondary" href="/cadastro">Criar minha conta</Link></div></section>
  <section><div className="eyebrow">FORMAÇÃO</div><h2 style={{marginTop:10}}>Cursos em destaque</h2>{courses.length ? <div className="grid">{courses.map(c=><article className="card" key={String(c._id)}><div className="eyebrow">{c.category || "Cyber Academy"}</div><h3>{c.title}</h3><p className="muted">{c.description || "Conheça esta formação."}</p><p className="muted">{c.workload ? `${c.workload} horas` : "Formação online"}</p></article>)}</div> : <div className="card"><h3>Novas formações em breve</h3><p className="muted">O catálogo será atualizado pela equipe acadêmica.</p></div>}</section></main>
  <footer><div className="container">© {new Date().getFullYear()} Cyber Academy. Educação, tecnologia e inovação.</div></footer></>;
}
