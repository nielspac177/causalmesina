#!/usr/bin/env node
// Standalone CLI: scans src/ and writes public/callgraph.json.
// The /code page reads source directly at build time; this script
// is for inspection and CI artefacts.
import { scanSource } from "../src/lib/scanSource.ts";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const out = resolve("public/callgraph.json");
mkdirSync(dirname(out), { recursive: true });
const graph = scanSource();
writeFileSync(out, JSON.stringify(graph, null, 2));
console.log(`callgraph: ${graph.nodes.length} files, ${graph.edges.length} edges → ${out}`);
