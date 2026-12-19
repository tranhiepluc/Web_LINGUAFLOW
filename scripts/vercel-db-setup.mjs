import { execSync } from "node:child_process";

if (process.env.VERCEL === "1" && process.env.DATABASE_URL) {
  console.log("🚀 Vercel build detected — syncing Prisma schema and seeding if empty...");
  execSync("npx prisma db push --skip-generate", { stdio: "inherit" });
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit" });
}
