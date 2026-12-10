import "dotenv/config";
import { hash } from "bcryptjs";
import { getDb } from "../src/lib/mongodb";

async function main() {
  const name=process.env.SEED_ADMIN_NAME;
  const email=process.env.SEED_ADMIN_EMAIL?.toLowerCase();
  const password=process.env.SEED_ADMIN_PASSWORD;
  if(!name||!email||!password||password.length<14) throw new Error("Defina nome, e-mail e senha de administrador com pelo menos 14 caracteres em .env.local.");
  const db=await getDb();
  const users=db.collection("users");
  await users.createIndex({email:1},{unique:true});
  if(await users.findOne({email})) { console.log("Este e-mail já existe. Nenhum usuário foi alterado."); process.exit(0); }
  await users.insertOne({name,email,passwordHash:await hash(password,12),role:"admin",status:"active",createdAt:new Date(),updatedAt:new Date()});
  console.log(`Administrador criado: ${email}`);
  process.exit(0);
}
main().catch(e=>{console.error(e);process.exit(1);});
