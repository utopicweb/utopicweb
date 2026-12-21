import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "projetos");
for (const name of ["assistencia-tecnica.webm", "assistencia-tecnica.webp", "suplementos.webm", "suplementos.webp"]) {
  const target = join(dir, name);
  const encoded = `${target}.b64`;
  if (!existsSync(target) && existsSync(encoded)) {
    writeFileSync(target, Buffer.from(readFileSync(encoded, "utf8"), "base64"));
  }
}
