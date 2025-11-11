import { hash } from "argon2";
import "dotenv/config";
import { DocumentStore } from "ravendb";
import { env } from "./main/config/env";

interface UserDocument {
  "@metadata": {
    "@collection": string;
  };
  name: string;
  cpf: string;
  email: string;
  password: string;
  birthdate: string;
  description: string;
  role: "admin" | "candidate";
  createdAt: string;
  updatedAt: string;
}

async function seedAdmin() {
  console.log("🌱 Iniciando seed do admin...");

  if (!env.RAVEN_DB_URL || !env.RAVEN_DB_DATABASE) {
    throw new Error(
      "Variáveis de ambiente RAVEN_DB_URL e RAVEN_DB_DATABASE são obrigatórias"
    );
  }

  const store = new DocumentStore(env.RAVEN_DB_URL, env.RAVEN_DB_DATABASE);
  store.initialize();

  try {
    const session = store.openSession();

    // Verifica se já existe um admin com este email
    const existingAdmin = await session
      .query<UserDocument>({ collection: "Users" })
      .whereEquals("email", "LeadIA@leadsoft.inf.br")
      .firstOrNull();

    if (existingAdmin) {
      console.log("⚠️  Admin já existe no banco de dados.");
      console.log(`   ID: ${existingAdmin["@metadata"]["@collection"]}`);
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Role: ${existingAdmin.role}`);
      await session.saveChanges();
      return;
    }

    // Hash da senha
    const hashedPassword = await hash("Lead@1234");

    // Criar documento do admin
    const adminUser: UserDocument = {
      "@metadata": {
        "@collection": "Users",
      },
      name: "LeadIA",
      cpf: "00000000000", // CPF fictício para admin
      email: "LeadIA@leadsoft.inf.br",
      password: hashedPassword,
      birthdate: new Date("1990-01-01").toISOString(),
      description: "Administrador principal do sistema Missão LeadIA",
      role: "admin",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await session.store(adminUser, `Users/${crypto.randomUUID()}`);
    await session.saveChanges();

    console.log("✅ Admin criado com sucesso!");
    console.log("");
    console.log("📋 Credenciais:");
    console.log("   Email: LeadIA@leadsoft.inf.br");
    console.log("   Senha: Lead@1234");
    console.log("");
    console.log(
      "🔐 Use estas credenciais para fazer login na área administrativa."
    );
  } catch (error) {
    console.error("❌ Erro ao criar admin:", error);
    throw error;
  } finally {
    store.dispose();
  }
}

// Executar seed
seedAdmin()
  .then(() => {
    console.log("🎉 Seed concluído!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Erro durante seed:", error);
    process.exit(1);
  });
