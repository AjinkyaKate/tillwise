import fs from "node:fs";
import path from "node:path";

// Docs live at the repo root so GitHub readers and the site read the same files.
const ROOT = path.join(process.cwd(), "..", "..", "docs");

export type Doc = { slug: string[]; title: string; section: string };

function walk(dir: string, base: string[] = []): Doc[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap((e) => {
    if (e.isDirectory()) return walk(path.join(dir, e.name), [...base, e.name]);
    if (!e.name.endsWith(".md")) return [];
    const text = fs.readFileSync(path.join(dir, e.name), "utf8");
    const name = e.name.replace(/\.md$/, "");
    return [{ slug: [...base, name], title: text.match(/^#\s+(.+)$/m)?.[1] ?? name, section: base.join(" / ") || "docs" }];
  });
}

export const allDocs = () => walk(ROOT);
export function readDoc(slug: string[]) {
  const file = path.join(ROOT, ...slug) + ".md";
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8");
}
