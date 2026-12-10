"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function RegisterForm() {
  const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const router=useRouter();
  async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");try{const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,password})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Não foi possível cadastrar.");router.push("/aluno");router.refresh();}catch(err){setError(err instanceof Error?err.message:"Erro inesperado.");}finally{setBusy(false);}}
  return <form onSubmit={submit}><label>Nome completo<input className="input" required minLength={3} maxLength={100} value={name} onChange={e=>setName(e.target.value)}/></label><label>E-mail<input className="input" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Senha (mínimo 10 caracteres)<input className="input" type="password" autoComplete="new-password" minLength={10} required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p role="alert" style={{color:"#fca5a5"}}>{error}</p>}<button className="btn" style={{width:"100%"}} disabled={busy}>{busy?"Criando conta...":"Criar conta gratuita"}</button></form>;
}
