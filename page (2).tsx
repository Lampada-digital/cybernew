import Link from "next/link";
import { RegisterForm } from "@/components/register-form";
export default function CadastroPage() {
  return <main className="container" style={{maxWidth:520}}><Link className="brand" href="/">CYBER <span>ACADEMY</span></Link><div className="card" style={{marginTop:35}}><div className="eyebrow">MATRÍCULA DIGITAL</div><h1 style={{fontSize:34,marginTop:10}}>Crie sua conta</h1><p className="muted">Cadastre-se para acompanhar sua jornada de aprendizagem.</p><RegisterForm/><p className="muted">Já possui conta? <Link href="/login" style={{color:"var(--teal)"}}>Entrar</Link></p></div></main>;
}
