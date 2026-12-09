#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { readText } from './lib/config.mjs';

const root = path.resolve(process.argv[2] ?? 'workspace/rs2b0t');
const out = path.resolve(process.argv[3] ?? 'data/api/api.json');
const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));
const source = lock.sources.find(s => s.id === 'rs2b0t');

const files = {
  runtime: path.join(root, 'packages/rs2b0t-api/index.js'),
  declarations: path.join(root, 'packages/rs2b0t-api/index.d.ts'),
  abi: path.join(root, 'src/bot/runtime/abi.ts')
};

function sourceFile(file, kind) {
  return ts.createSourceFile(file, readText(file), ts.ScriptTarget.Latest, true, kind);
}

function hasModifier(node, kind) {
  return !!node.modifiers?.some(m => m.kind === kind);
}

function nameOf(node) {
  const n = node.name;
  if (!n) return null;
  if (ts.isIdentifier(n) || ts.isStringLiteral(n) || ts.isNumericLiteral(n)) return n.text;
  return n.getText();
}

function jsdoc(node, sf) {
  const docs = ts.getJSDocCommentsAndTags(node);
  const parts = [];
  const tags = [];
  for (const d of docs) {
    if (ts.isJSDoc(d) && d.comment) {
      const text = typeof d.comment === 'string' ? d.comment : d.comment.map(c => c.text).join('');
      if (text.trim()) parts.push(text.trim());
    }
    if (ts.isJSDocDeprecatedTag?.(d)) tags.push({ tag: 'deprecated', text: d.comment ?? '' });
    if (ts.isJSDocSeeTag?.(d)) tags.push({ tag: 'see', text: d.name?.getText(sf) ?? '' });
    if (ts.isJSDocExampleTag?.(d)) tags.push({ tag: 'example', text: typeof d.comment === 'string' ? d.comment : '' });
  }
  return { description: parts.join('\n\n'), tags };
}

function signatureOf(node, sf) {
  return node.getText(sf).replace(/\s+/g, ' ').trim();
}

function memberInfo(node, sf) {
  const name = ts.isConstructorDeclaration(node) ? 'constructor' : nameOf(node);
  if (!name) return null;
  const visibility = hasModifier(node, ts.SyntaxKind.PrivateKeyword) ? 'private'
    : hasModifier(node, ts.SyntaxKind.ProtectedKeyword) ? 'protected' : 'public';
  let kind = 'property';
  if (ts.isMethodDeclaration(node) || ts.isMethodSignature(node)) kind = 'method';
  else if (ts.isGetAccessorDeclaration(node)) kind = 'getter';
  else if (ts.isSetAccessorDeclaration(node)) kind = 'setter';
  else if (ts.isConstructorDeclaration(node)) kind = 'constructor';
  else if (ts.isCallSignatureDeclaration(node)) kind = 'call';
  else if (ts.isIndexSignatureDeclaration(node)) kind = 'index';
  const doc = jsdoc(node, sf);
  return {
    name,
    kind,
    visibility,
    static: hasModifier(node, ts.SyntaxKind.StaticKeyword),
    readonly: hasModifier(node, ts.SyntaxKind.ReadonlyKeyword),
    optional: !!node.questionToken,
    signature: signatureOf(node, sf),
    description: doc.description,
    tags: doc.tags
  };
}

function typeMembers(typeNode, sf) {
  if (!typeNode) return [];
  if (ts.isTypeLiteralNode(typeNode)) {
    return typeNode.members.map(m => memberInfo(m, sf)).filter(Boolean);
  }
  if (ts.isIntersectionTypeNode(typeNode)) {
    return typeNode.types.flatMap(t => typeMembers(t, sf));
  }
  return [];
}

const declSf = sourceFile(files.declarations, ts.ScriptKind.TS);
const decls = [];
const typeNames = new Map();

for (const stmt of declSf.statements) {
  if (!hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) continue;
  const doc = jsdoc(stmt, declSf);
  if (ts.isVariableStatement(stmt)) {
    for (const d of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(d.name)) continue;
      const members = typeMembers(d.type, declSf);
      decls.push({
        name: d.name.text,
        kind: 'const',
        type: d.type ? d.type.getText(declSf).replace(/\s+/g, ' ').trim() : 'unknown',
        signature: signatureOf(d, declSf),
        description: doc.description,
        tags: doc.tags,
        members
      });
    }
  } else if (ts.isClassDeclaration(stmt) && stmt.name) {
    decls.push({
      name: stmt.name.text,
      kind: 'class',
      abstract: hasModifier(stmt, ts.SyntaxKind.AbstractKeyword),
      type: stmt.getText(declSf).slice(0, 500),
      signature: `class ${stmt.name.text}`,
      description: doc.description,
      tags: doc.tags,
      members: stmt.members.map(m => memberInfo(m, declSf)).filter(Boolean).filter(m => m.visibility === 'public')
    });
  } else if (ts.isFunctionDeclaration(stmt) && stmt.name) {
    decls.push({
      name: stmt.name.text,
      kind: 'function',
      type: stmt.type ? stmt.type.getText(declSf) : 'unknown',
      signature: signatureOf(stmt, declSf),
      description: doc.description,
      tags: doc.tags,
      members: []
    });
  } else if (ts.isInterfaceDeclaration(stmt)) {
    typeNames.set(stmt.name.text, stmt.members.map(m => memberInfo(m, declSf)).filter(Boolean));
    decls.push({
      name: stmt.name.text,
      kind: 'interface',
      type: stmt.getText(declSf).slice(0, 500),
      signature: `interface ${stmt.name.text}`,
      description: doc.description,
      tags: doc.tags,
      members: typeNames.get(stmt.name.text)
    });
  } else if (ts.isTypeAliasDeclaration(stmt)) {
    decls.push({
      name: stmt.name.text,
      kind: 'type',
      type: stmt.type.getText(declSf).replace(/\s+/g, ' ').trim(),
      signature: signatureOf(stmt, declSf),
      description: doc.description,
      tags: doc.tags,
      members: typeMembers(stmt.type, declSf)
    });
  }
}

function bindingNames(name, into) {
  if (ts.isIdentifier(name)) into.push(name.text);
  else if (ts.isObjectBindingPattern(name) || ts.isArrayBindingPattern(name)) {
    for (const el of name.elements) if (ts.isBindingElement(el)) bindingNames(el.name, into);
  }
  return into;
}
function objectLiteralMembers(expr) {
  if (!expr) return new Set();
  if (ts.isObjectLiteralExpression(expr)) {
    return new Set(expr.properties.map(p => ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p) || ts.isMethodDeclaration(p) ? nameOf(p) : null).filter(Boolean));
  }
  if (ts.isParenthesizedExpression(expr) || ts.isAsExpression(expr) || ts.isTypeAssertionExpression(expr)) return objectLiteralMembers(expr.expression);
  if (ts.isCallExpression(expr) && expr.arguments.length) return objectLiteralMembers(expr.arguments[0]);
  return new Set();
}

const runSf = sourceFile(files.runtime, ts.ScriptKind.JS);
const runtime = new Set();
for (const stmt of runSf.statements) {
  if (ts.isVariableStatement(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
    for (const d of stmt.declarationList.declarations) for (const n of bindingNames(d.name, [])) runtime.add(n);
  } else if (ts.isExportDeclaration(stmt) && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
    for (const e of stmt.exportClause.elements) runtime.add(e.name.text);
  }
}

const abiSf = sourceFile(files.abi, ts.ScriptKind.TS);
let abiNames = new Set();
function findAbi(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'abi') {
    abiNames = objectLiteralMembers(node.initializer);
  }
  ts.forEachChild(node, findAbi);
}
findAbi(abiSf);

const declByName = new Map(decls.map(d => [d.name, d]));
const exports = [...runtime].sort().map(name => {
  const decl = declByName.get(name) ?? null;
  const classification = decl ? 'public-external' : 'runtime-drift';
  return {
    name,
    classification,
    runtimeExported: true,
    declared: !!decl,
    abiInstalled: abiNames.has(name),
    kind: decl?.kind ?? 'undeclared',
    description: decl?.description ?? '',
    signature: decl?.signature ?? '',
    type: decl?.type ?? 'unknown',
    tags: decl?.tags ?? [],
    members: decl?.members ?? [],
    memberCount: decl?.members?.length ?? 0,
    documentation: decl ? `docs/api/reference/${name}.md` : null
  };
});

const declaredButNotRuntime = decls.filter(d => !runtime.has(d.name)).map(d => d.name).sort();
const abiOnly = [...abiNames].filter(n => !runtime.has(n)).sort();
const eventsDecl = declByName.get('EventMap');
const events = (eventsDecl?.members ?? []).map(e => ({
  name: e.name,
  payload: e.signature.replace(/^['"]|['"].*$/g, '').trim(),
  description: e.description
}));

const result = {
  schemaVersion: 1,
  generatedAt: process.env.GENERATED_AT ?? `${source.verifiedAt}T00:00:00.000Z`,
  source: {
    repository: source.url,
    branch: source.branch,
    commit: source.commit,
    files: ['packages/rs2b0t-api/index.js', 'packages/rs2b0t-api/index.d.ts', 'src/bot/runtime/abi.ts']
  },
  stats: {
    runtimeExports: runtime.size,
    declaredExports: decls.length,
    publicExports: exports.filter(e => e.classification === 'public-external').length,
    runtimeDrift: exports.filter(e => e.classification === 'runtime-drift').length,
    documentedMembers: exports.reduce((n, e) => n + e.memberCount, 0),
    abiInstalled: abiNames.size,
    abiOnly: abiOnly.length,
    declaredButNotRuntime: declaredButNotRuntime.length,
    typesAndInterfaces: decls.filter(d => d.kind === 'interface' || d.kind === 'type').length
  },
  exports,
  typeDeclarations: decls.filter(d => d.kind === 'interface' || d.kind === 'type'),
  events,
  excluded: {
    note: 'Installed on globalThis.__rs2b0t but not re-exported by @rs2b0t/api. Names are intentionally not published in the public dataset; only the count is published.',
    abiOnlyCount: abiOnly.length,
    internalPacketApis: ['Any packet construction, opcode tables and packet-send helpers are excluded from this documentation.']
  },
  declarationOnly: declaredButNotRuntime
};

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(result, null, 2) + '\n');
fs.mkdirSync('research', { recursive: true });
fs.writeFileSync('research/abi-only.json', JSON.stringify({ generatedAt: result.generatedAt, abiOnly }, null, 2) + '\n');
console.log(JSON.stringify(result.stats, null, 2));

