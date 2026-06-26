import { generateKeyPair, exportPKCS8, exportSPKI } from "jose";
import { writeFileSync, existsSync, readFileSync } from "fs";
import { resolve } from "path";

const envPath = resolve(process.cwd(), ".env.local");
const { privateKey, publicKey } = await generateKeyPair("RS256", { extractable: true });

const privatePem = await exportPKCS8(privateKey);
const publicPem = await exportSPKI(publicKey);

const privateOneLine = privatePem.replace(/\n/g, "\\n");
const publicOneLine = publicPem.replace(/\n/g, "\\n");

const block = `
# RS256 JWT (generated ${new Date().toISOString()})
JWT_PRIVATE_KEY_RS256="${privateOneLine}"
JWT_PUBLIC_KEY_RS256="${publicOneLine}"
JWT_ISSUER=fiverr:enterprise:auth
`;

if (existsSync(envPath)) {
  const current = readFileSync(envPath, "utf8");
  if (current.includes("JWT_PRIVATE_KEY_RS256")) {
    console.log(".env.local already contains JWT keys — append manually if you need to rotate.");
  } else {
    writeFileSync(envPath, current.trimEnd() + block, "utf8");
    console.log("Appended JWT keys to .env.local");
  }
} else {
  writeFileSync(envPath, block.trim() + "\n", "utf8");
  console.log("Created .env.local with JWT keys");
}

console.log("Done. Restart `npm run dev`.");
