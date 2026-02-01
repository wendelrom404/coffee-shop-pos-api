import fs from "fs";

export function ensureUploadsDir(dir: string = "uploads") {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
}
