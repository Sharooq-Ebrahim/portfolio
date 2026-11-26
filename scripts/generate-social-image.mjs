// Uses sharp when available locally; no browser or network requests required.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const sharp = require(process.env.PORTFOLIO_SHARP_PATH || "sharp");
await sharp(
  fileURLToPath(new URL("../public/social-preview.svg", import.meta.url)),
)
  .png()
  .toFile(
    fileURLToPath(new URL("../public/social-preview.png", import.meta.url)),
  );
console.log("Generated 1200 x 630 social preview.");
