import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, dirname } from "node:path";

const SRC = resolve("src");
const EXTS = new Set([".astro", ".ts", ".tsx", ".js", ".mjs", ".jsx", ".css"]);

export interface FileNode {
  id: string;
  path: string;
  ext: string;
  lines: number;
  bytes: number;
  imports: string[];
  category: "page" | "layout" | "component" | "style" | "lib" | "other";
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const s = statSync(full);
    if (s.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function categorise(rel: string): FileNode["category"] {
  if (rel.startsWith("pages/")) return "page";
  if (rel.startsWith("layouts/")) return "layout";
  if (rel.startsWith("components/")) return "component";
  if (rel.startsWith("styles/")) return "style";
  if (rel.startsWith("lib/")) return "lib";
  return "other";
}

const importRe =
  /(?:^|\n)\s*import\s+(?:[^"']*?from\s+)?["']([^"']+)["']|require\(["']([^"']+)["']\)/g;

export function scanSource(): { nodes: FileNode[]; edges: { source: string; target: string }[] } {
  const files = walk(SRC).filter((f) => EXTS.has(f.slice(f.lastIndexOf("."))));
  const idForPath = new Map<string, string>();

  const nodes: FileNode[] = files.map((f) => {
    const rel = relative(SRC, f);
    const id = rel.replace(/\\/g, "/");
    idForPath.set(f, id);
    const content = readFileSync(f, "utf8");
    const imports: string[] = [];
    let m: RegExpExecArray | null;
    importRe.lastIndex = 0;
    while ((m = importRe.exec(content))) imports.push(m[1] ?? m[2]);
    return {
      id,
      path: rel,
      ext: rel.slice(rel.lastIndexOf(".")),
      lines: content.split("\n").length,
      bytes: content.length,
      imports,
      category: categorise(rel),
    };
  });

  const idSet = new Set(nodes.map((n) => n.id));
  const edges: { source: string; target: string }[] = [];

  for (const n of nodes) {
    const fileAbs = resolve(SRC, n.path);
    for (const spec of n.imports) {
      if (!spec.startsWith(".") && !spec.startsWith("/") && !spec.startsWith("..")) continue;
      const base = resolve(dirname(fileAbs), spec);
      const candidates = [
        base,
        base + ".astro",
        base + ".ts",
        base + ".tsx",
        base + ".js",
        base + ".mjs",
        base + ".jsx",
        base + ".css",
        join(base, "index.ts"),
        join(base, "index.tsx"),
        join(base, "index.js"),
      ];
      for (const c of candidates) {
        const rel = relative(SRC, c).replace(/\\/g, "/");
        if (idSet.has(rel)) {
          edges.push({ source: n.id, target: rel });
          break;
        }
      }
    }
  }
  return { nodes, edges };
}
