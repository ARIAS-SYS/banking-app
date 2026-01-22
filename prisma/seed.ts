import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

// Adapter para Neon / Postgres
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // 1️⃣ Crear usuario base (simula usuario de Clerk)
  const user = await prisma.user.create({
    data: {
      clerkId: "clerk_test_user_123",
      email: "demo@bankapp.com",

      firstName: "Juan",
      lastName: "Perez",
      name: "Juan Perez",

      address1: "Av. Siempre Viva 123",
      city: "La Paz",
      state: "LP",
      postalCode: "0000",
      dateOfBirth: "1998-05-12",
      ssn: "123-45-6789",

      dwollaCustomerUrl: "https://api.dwolla.com/customers/demo",
      dwollaCustomerId: "dwolla_demo_123",
    },
  });

  console.log("✅ User creado:", user.id);

  // 2️⃣ Crear 2 bancos
  const bank1 = await prisma.bank.create({
    data: {
      bankId: "bank_demo_001",
      accessToken: "access_token_demo_001",
      fundingSourceUrl: "https://api.dwolla.com/funding-sources/001",
      shareableId: "share_bank_001",
      userId: user.id,
    },
  });

  const bank2 = await prisma.bank.create({
    data: {
      bankId: "bank_demo_002",
      accessToken: "access_token_demo_002",
      fundingSourceUrl: "https://api.dwolla.com/funding-sources/002",
      shareableId: "share_bank_002",
      userId: user.id,
    },
  });

  console.log("🏦 Bancos creados");

  // 3️⃣ Crear 6 cuentas (3 por banco)

  const accounts = [];

  for (let i = 1; i <= 6; i++) {
    const account = await prisma.account.create({
      data: {
        availableBalance: 1000 + i * 500,
        currentBalance: 1200 + i * 400,

        officialName: `Checking Account ${i}`,
        mask: `00${i}`,
        institutionId: i <= 3 ? "ins_001" : "ins_002",
        name: `Cuenta ${i}`,
        type: "depository",
        subtype: "checking",

        appwriteItemId: `item_demo_${i}`,
        shareableId: `share_account_${i}`,

        userId: user.id,
        bankId: i <= 3 ? bank1.id : bank2.id,
      },
    });

    accounts.push(account);
  }

  console.log("💳 6 cuentas creadas");

  // 4️⃣ Crear muchas transacciones por cuenta

  const categories = ["Food and Drink", "Travel", "Transfer", "Shopping"];
  const channels = ["online", "in_store", "transfer"];
  const names = ["Amazon", "Uber", "Netflix", "Spotify", "Apple", "Transfer"];

  for (const account of accounts) {
    for (let i = 1; i <= 15; i++) {
      const isTransfer = i % 5 === 0;

      await prisma.transaction.create({
        data: {
          name: names[i % names.length],
          paymentChannel: "card",
          type: isTransfer ? "transfer" : "payment",

          amount: Math.round(Math.random() * 300 + 20),
          pending: false,
          category: categories[i % categories.length],
          date: new Date().toISOString().split("T")[0],
          image: "",
          channel: channels[i % channels.length],

          accountId: account.id,

          // Si es transferencia, simular bancos origen/destino
          senderBankId: isTransfer ? bank1.id : null,
          receiverBankId: isTransfer ? bank2.id : null,
        },
      });
    }
  }

  console.log("💸 Transacciones creadas");

  console.log("🎉 Seed completado con éxito");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
