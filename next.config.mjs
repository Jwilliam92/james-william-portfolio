import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public", { recursive: true });
copyFileSync("CV_James_William_IA.pdf", "public/CV_James_William_IA.pdf");

export default { devIndicators: false };
