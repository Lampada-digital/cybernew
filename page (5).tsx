import Link from "next/link";
import { LoginForm } from "@/components/login-form";
export default function LoginPage() {
  return <main className="container" style={{maxWidth:520}}><Link className="brand" href="/">CYBER <span>ACADEMY</span></Link><div className="card" style={{marginTop:35}}><div className="eyebrow">AMBIENTE ACADÊMICO</div><h1 style={{fontSize:34,marginTop:10}}>Acesse sua conta</h1><p className="muted">Entre para continuar seus estudos.</p><LoginForm/><p className="muted">Ainda não tem conta? <Link href="/cadastro" style={{color:"var(--teal)"}}>Criar conta</Link></p></div></main>;
}
