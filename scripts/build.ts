// Validates every spec against /schemas and regenerates docs, presets and INDEX.md.
//
//   node scripts/build.ts           validate and write generated files
//   node scripts/build.ts --check   validate and fail if generated files are stale

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { checkConsistency } from './lib/consistency.ts';
import { renderAll } from './lib/render.ts';
import type { Domain, LoadedSpec, Spec } from './lib/types.ts';
import { DOMAINS } from './lib/types.ts';
import { checkSchemas, loadSchemas, validate } from './lib/validator.ts';
import type { Issue } from './lib/validator.ts';

const ROOT = join(import.meta.dirname, '..');
const CHECK = process.argv.includes('--check');
/** Directories whose content is fully generated. Stale files there are removed. */
const GENERATED_DIRS = ['docs', 'presets'];

function main(): void {
  const registry = loadSchemas(join(ROOT, 'schemas'));
  const schemaIssues = checkSchemas(registry);
  if (schemaIssues.length) fail('Schema errors', schemaIssues);

  const { specs, issues } = loadSpecs();
  for (const spec of specs) {
    for (const issue of validate(registry, `${spec.data.domain}.schema.json`, spec.data)) {
      issues.push({ path: `${spec.file} ${issue.path}`, message: issue.message });
    }
  }
  if (issues.length) fail('Validation errors', issues);

  const consistency = checkConsistency(specs);
  if (consistency.length) fail('Consistency errors', consistency);

  const outputs = renderAll(specs);
  const existing = new Set(GENERATED_DIRS.flatMap((dir) => listFiles(join(ROOT, dir))));
  if (existsSync(join(ROOT, 'INDEX.md'))) existing.add('INDEX.md');

  const changed = [...outputs].filter(([file, content]) => readOrNull(file) !== content).map(([file]) => file);
  const stale = [...existing].filter((file) => !outputs.has(file));

  if (CHECK) {
    if (changed.length || stale.length) {
      fail('Generated files are out of date. Run "npm run build" and commit the result', [
        ...changed.map((file) => ({ path: file, message: existing.has(file) ? 'differs' : 'missing' })),
        ...stale.map((file) => ({ path: file, message: 'not produced by any spec' })),
      ]);
    }
    console.log(`OK: ${specs.length} specs valid, ${outputs.size} generated files up to date.`);
    return;
  }

  for (const file of changed) {
    const target = join(ROOT, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, outputs.get(file)!);
  }
  for (const file of outputs.keys()) {
    if (file.endsWith('.sh')) chmodSync(join(ROOT, file), 0o755);
  }
  for (const file of stale) rmSync(join(ROOT, file));
  for (const dir of GENERATED_DIRS) removeEmptyDirs(join(ROOT, dir));

  console.log(
    `OK: ${specs.length} specs valid. ${outputs.size} generated files: ${changed.length} written, ${stale.length} removed.`,
  );
}

function loadSpecs(): { specs: LoadedSpec[]; issues: Issue[] } {
  const specs: LoadedSpec[] = [];
  const issues: Issue[] = [];
  const specsDir = join(ROOT, 'specs');

  for (const folder of readdirSync(specsDir).sort()) {
    if (folder.startsWith('.')) continue;
    if (!DOMAINS.includes(folder as Domain)) {
      issues.push({ path: `specs/${folder}`, message: `unknown domain folder; expected one of ${DOMAINS.join(', ')}` });
      continue;
    }
    for (const name of readdirSync(join(specsDir, folder)).sort()) {
      const file = `specs/${folder}/${name}`;
      if (!name.endsWith('.json')) {
        issues.push({ path: file, message: 'only .json files are allowed in specs/' });
        continue;
      }
      try {
        const data = JSON.parse(readFileSync(join(ROOT, file), 'utf8')) as Spec;
        specs.push({ file, folder, basename: name.slice(0, -'.json'.length), data });
      } catch (error) {
        issues.push({ path: file, message: `invalid JSON: ${(error as Error).message}` });
      }
    }
  }
  specs.sort((a, b) => DOMAINS.indexOf(a.folder as Domain) - DOMAINS.indexOf(b.folder as Domain) || a.basename.localeCompare(b.basename));
  return { specs, issues };
}

function listFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name !== '.DS_Store')
    .map((entry) => relative(ROOT, join(entry.parentPath, entry.name)).split(sep).join('/'));
}

function removeEmptyDirs(dir: string): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) removeEmptyDirs(join(dir, entry.name));
  }
  if (readdirSync(dir).length === 0) rmSync(dir, { recursive: true });
}

function readOrNull(file: string): string | null {
  const path = join(ROOT, file);
  return existsSync(path) ? readFileSync(path, 'utf8') : null;
}

function fail(title: string, issues: Issue[]): never {
  console.error(`${title} (${issues.length}):`);
  for (const issue of issues) console.error(`  ${issue.path}: ${issue.message}`);
  process.exit(1);
}

main();
