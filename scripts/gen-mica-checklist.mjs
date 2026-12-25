#!/usr/bin/env node
/**
 * gen-mica-checklist.mjs — [NP-ONE-SET 2026-12-25] the short MiCA checklist is cut out of the MiCA pack.
 *
 * WHY. Until version 2 this folder held two lists called “40 rules” that did not agree: the pack and a typed checklist with
 * other rules, other numbers and a line “0–3 fails: safe to ship”. Now there is one list. This script takes the number, the title,
 * the basis, the citation and the test of each rule out of the pack and writes the checklist. Nobody types it.
 *
 *   node scripts/gen-mica-checklist.mjs            write skills/mica-marketing-self-audit/references/mica-marketing-self-audit.md
 *   node scripts/gen-mica-checklist.mjs --check    exit 1 if the file is not what the pack gives
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const PACK = path.join(ROOT, 'mica-marketing-self-audit-pro', 'SKILL.md');
const OUT = path.join(ROOT, 'mica-marketing-self-audit', 'references', 'mica-marketing-self-audit.md');

export function checklist(md) {
  const version = md.match(/^\s+version:\s*(\S+)/m)[1], out = []; let n = 0;
  for (const part of md.split(/^(?=### |#### Rule )/m)) {
    const h = part.match(/^### (.+)$/m), r = part.match(/^#### Rule (\d+) — (.+)$/m);
    if (!r) { if (h && /#### Rule|^### [A-Z0-9]/.test(part)) out.push(`\n## ${h[1].trim()}\n`); continue; }
    const g = (k) => (part.match(new RegExp(`^- \\*\\*${k}:\\*\\* (.+)$`, 'm')) || [, ''])[1].trim();
    n++; out.push(`- [ ] **${r[1]}. ${r[2].trim()}** ${g('Severity')}. *${g('Basis')}: ${g('Citation').replace(/^Basis: [^·]*· /, '')}*`);
  }
  const body = out.filter((l, i) => !(l.startsWith('\n## ') && (out[i + 1] === undefined || out[i + 1].startsWith('\n## ')))).join('\n');
  return `# MiCA marketing checklist

**The ${n} rules of the MiCA pack (version ${version}) as a tick list.** Written by scripts/gen-mica-checklist.mjs from mica-marketing-self-audit-pro; do not edit by hand.

Each line: the rule, what fails and what is only flagged, and the text it rests on. “Law” binds you. “Supervisor” is how an authority reads the law. “Our reading” and “Good practice” fail an advert only where a stated number or fact is false. The words of the law, how to look and how to rewrite are in the pack: [mica-marketing-self-audit-pro](../../mica-marketing-self-audit-pro/SKILL.md).

This is information, not legal advice. A list finds common faults; it does not clear an advert.
${body}
`;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const want = checklist(fs.readFileSync(PACK, 'utf8'));
  if (process.argv.includes('--check')) { const ok = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === want; console.log(ok ? 'gen-mica-checklist: the checklist is what the pack gives' : 'RED: the checklist is not what the pack gives; run node scripts/gen-mica-checklist.mjs'); process.exit(ok ? 0 : 1); }
  fs.writeFileSync(OUT, want); console.log(`wrote ${path.relative(ROOT, OUT)}: ${(want.match(/^- \[ \]/gm) || []).length} rules, ${want.length} characters`);
}
