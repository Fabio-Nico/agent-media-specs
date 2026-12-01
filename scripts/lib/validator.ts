// Minimal JSON Schema (draft 2020-12) validator with zero dependencies.
//
// It implements only the keywords listed in SUPPORTED_KEYWORDS. Any other
// keyword found in /schemas makes the build fail, so a schema can never rely
// on a rule that is silently ignored. To use a new keyword, implement it here
// first.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

type Schema = { [key: string]: unknown };

export interface Issue {
  path: string;
  message: string;
}

const ANNOTATIONS = ['$schema', '$id', '$defs', 'title', 'description'];
const ASSERTIONS = [
  '$ref',
  'type',
  'properties',
  'required',
  'additionalProperties',
  'items',
  'enum',
  'const',
  'pattern',
  'minLength',
  'minimum',
  'maximum',
  'exclusiveMinimum',
  'minItems',
  'maxItems',
  'uniqueItems',
];
export const SUPPORTED_KEYWORDS = new Set([...ANNOTATIONS, ...ASSERTIONS]);

export type SchemaRegistry = Map<string, Schema>;

export function loadSchemas(dir: string): SchemaRegistry {
  const registry: SchemaRegistry = new Map();
  for (const name of readdirSync(dir).sort()) {
    if (!name.endsWith('.schema.json')) continue;
    registry.set(name, JSON.parse(readFileSync(join(dir, name), 'utf8')) as Schema);
  }
  return registry;
}

/** Reports unsupported keywords and unresolvable $ref values in every schema. */
export function checkSchemas(registry: SchemaRegistry): Issue[] {
  const issues: Issue[] = [];
  const walk = (node: unknown, file: string, path: string): void => {
    if (!isObject(node)) {
      issues.push({ path: `${file}${path}`, message: 'schema must be an object' });
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (!SUPPORTED_KEYWORDS.has(key)) {
        issues.push({ path: `${file}${path}`, message: `unsupported keyword "${key}"` });
        continue;
      }
      if (key === 'properties' || key === '$defs') {
        for (const [name, sub] of Object.entries(value as Schema)) walk(sub, file, `${path}/${key}/${name}`);
      } else if (key === 'items' || (key === 'additionalProperties' && isObject(value))) {
        walk(value, file, `${path}/${key}`);
      } else if (key === '$ref') {
        try {
          resolveRef(registry, file, value as string);
        } catch (error) {
          issues.push({ path: `${file}${path}`, message: (error as Error).message });
        }
      }
    }
  };
  for (const [file, schema] of registry) walk(schema, file, '#');
  return issues;
}

function resolveRef(registry: SchemaRegistry, currentFile: string, ref: string): { schema: Schema; file: string } {
  const [filePart, pointer = ''] = ref.split('#');
  const file = filePart === '' ? currentFile : filePart;
  let node: unknown = registry.get(file);
  if (node === undefined) throw new Error(`$ref "${ref}": unknown schema file "${file}"`);
  for (const segment of pointer.split('/').filter(Boolean)) {
    node = isObject(node) ? node[segment.replace(/~1/g, '/').replace(/~0/g, '~')] : undefined;
    if (node === undefined) throw new Error(`$ref "${ref}": pointer not found`);
  }
  if (!isObject(node)) throw new Error(`$ref "${ref}": target is not a schema`);
  return { schema: node, file };
}

export function validate(registry: SchemaRegistry, schemaFile: string, value: unknown): Issue[] {
  const root = registry.get(schemaFile);
  if (!root) return [{ path: '', message: `unknown schema "${schemaFile}"` }];
  const issues: Issue[] = [];
  check(registry, root, schemaFile, value, '', issues);
  return issues;
}

function check(registry: SchemaRegistry, schema: Schema, file: string, value: unknown, path: string, issues: Issue[]): void {
  const at = path || '/';
  const fail = (message: string): void => {
    issues.push({ path: at, message });
  };

  if (typeof schema.$ref === 'string') {
    const target = resolveRef(registry, file, schema.$ref);
    check(registry, target.schema, target.file, value, path, issues);
  }

  if (schema.type !== undefined && !matchesType(value, schema.type as string)) {
    fail(`expected ${schema.type as string}, got ${describe(value)}`);
    return;
  }

  if ('const' in schema && !sameValue(value, schema.const)) {
    fail(`must be ${JSON.stringify(schema.const)}`);
  }
  if (Array.isArray(schema.enum) && !schema.enum.some((option) => sameValue(option, value))) {
    fail(`must be one of ${schema.enum.map((option) => JSON.stringify(option)).join(', ')}; got ${JSON.stringify(value)}`);
  }

  if (typeof value === 'string') {
    if (typeof schema.minLength === 'number' && value.length < schema.minLength) {
      fail(`must have at least ${schema.minLength} characters`);
    }
    if (typeof schema.pattern === 'string' && !new RegExp(schema.pattern, 'u').test(value)) {
      fail(`"${value}" does not match ${schema.pattern}`);
    }
  }

  if (typeof value === 'number') {
    if (typeof schema.minimum === 'number' && value < schema.minimum) fail(`must be >= ${schema.minimum}`);
    if (typeof schema.maximum === 'number' && value > schema.maximum) fail(`must be <= ${schema.maximum}`);
    if (typeof schema.exclusiveMinimum === 'number' && value <= schema.exclusiveMinimum) {
      fail(`must be > ${schema.exclusiveMinimum}`);
    }
  }

  if (Array.isArray(value)) {
    if (typeof schema.minItems === 'number' && value.length < schema.minItems) fail(`must have at least ${schema.minItems} items`);
    if (typeof schema.maxItems === 'number' && value.length > schema.maxItems) fail(`must have at most ${schema.maxItems} items`);
    if (schema.uniqueItems === true) {
      const seen = new Set<string>();
      for (const item of value) {
        const key = JSON.stringify(item);
        if (seen.has(key)) fail(`duplicate item ${key}`);
        seen.add(key);
      }
    }
    if (isObject(schema.items)) {
      value.forEach((item, index) => check(registry, schema.items as Schema, file, item, `${path}/${index}`, issues));
    }
  }

  if (isObject(value)) {
    const properties = isObject(schema.properties) ? schema.properties : {};
    if (Array.isArray(schema.required)) {
      for (const key of schema.required as string[]) {
        if (!(key in value)) fail(`missing required property "${key}"`);
      }
    }
    for (const [key, child] of Object.entries(value)) {
      const childPath = `${path}/${key}`;
      if (key in properties) {
        check(registry, properties[key] as Schema, file, child, childPath, issues);
      } else if (schema.additionalProperties === false) {
        issues.push({ path: childPath, message: 'property is not allowed' });
      } else if (isObject(schema.additionalProperties)) {
        check(registry, schema.additionalProperties, file, child, childPath, issues);
      }
    }
  }
}

function isObject(value: unknown): value is Schema {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function matchesType(value: unknown, type: string): boolean {
  switch (type) {
    case 'object':
      return isObject(value);
    case 'array':
      return Array.isArray(value);
    case 'string':
      return typeof value === 'string';
    case 'boolean':
      return typeof value === 'boolean';
    case 'null':
      return value === null;
    case 'number':
      return typeof value === 'number' && Number.isFinite(value);
    case 'integer':
      return Number.isInteger(value);
    default:
      throw new Error(`unsupported type "${type}"`);
  }
}

function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function describe(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}
