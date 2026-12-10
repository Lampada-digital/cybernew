"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function LoginForm() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const router=useRouter();
  async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");try{const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Não foi possível entrar.");router.push(d.redirect||"/aluno");router.refresh();}catch(err){setError(err instanceof Error?err.message:"Erro inesperado.");}finally{setBusy(false);}}
  return <form onSubmit={submit}><label>E-mail<input className="input" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Senha<input className="input" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p role="alert" style={{color:"#fca5a5"}}>{error}</p>}<button className="btn" style={{width:"100%"}} disabled={busy}>{busy?"Entrando...":"Entrar"}</button></form>;
}
