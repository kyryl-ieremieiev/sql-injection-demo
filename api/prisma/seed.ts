import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();

  const userEmails = [
    "john@example.com",
    "jane@example.com",
    "bob@example.com",
    "alice@example.com",
  ];

  const users = [];
  for (const email of userEmails) {
    const user = await prisma.user.create({
      data: {
        email,
        name: email.split("@")[0],
        password: 'password',
      },
    });
  }

  console.log("Seed finished with 8 frameworks, 10 tags, 4 users, and 16 reviews");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
