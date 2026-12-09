#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(process.argv[2] ?? 'workspace/rs2b0t');
const api = JSON.parse(fs.readFileSync('data/api/api.json', 'utf8'));

function walk(dir, predicate = () => true) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}
function sourceFile(file) {
  return ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
}
function nameOf(node) {
  const name = node.name;
  if (!name) return null;
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)) return name.text;
  return name.getText();
}
function hasMod(node, kind) {
  return !!node.modifiers?.some(m => m.kind === kind);
}
function unwrap(expr) {
  if (!expr) return null;
  if (ts.isObjectLiteralExpression(expr)) return expr;
  if (ts.isParenthesizedExpression(expr) || ts.isAsExpression(expr) || ts.isTypeAssertionExpression(expr)) return unwrap(expr.expression);
  if (ts.isCallExpression(expr) && expr.arguments.length) return unwrap(expr.arguments[0]);
  return null;
}
function methodInfo(node, sf) {
  const name = nameOf(node);
  if (!name) return null;
  return {
    name,
    kind: 'method',
    params: node.parameters.length,
    optional: node.parameters.filter(x => x.questionToken).length,
    rest: node.parameters.some(x => x.dotDotDotToken),
    returnType: node.type ? node.type.getText(sf).replace(/\s+/g, ' ').trim() : null
  };
}
function implMembersFromObject(object, sf) {
  return object.properties.map(p => {
    if (ts.isSpreadAssignment(p)) return { name: '...', kind: 'spread' };
    const name = nameOf(p);
    if (!name) return null;
    if (ts.isMethodDeclaration(p)) return methodInfo(p, sf);
    return { name, kind: 'property' };
  }).filter(Boolean);
}
function implMembersFromClass(node, sf) {
  const members = [];
  for (const m of node.members) {
    if (hasMod(m, ts.SyntaxKind.PrivateKeyword) || hasMod(m, ts.SyntaxKind.ProtectedKeyword)) continue;
    if (ts.isConstructorDeclaration(m)) {
      members.push({ name: 'constructor', kind: 'constructor', params: m.parameters.length });
      for (const parameter of m.parameters) {
        if (ts.isIdentifier(parameter.name) && parameter.modifiers?.some(x => x.kind === ts.SyntaxKind.ReadonlyKeyword || x.kind === ts.SyntaxKind.PublicKeyword || x.kind === ts.SyntaxKind.PrivateKeyword || x.kind === ts.SyntaxKind.ProtectedKeyword)) {
          members.push({ name: parameter.name.text, kind: 'property', fromConstructor: true });
        }
      }
      continue;
    }
    const name = nameOf(m);
    if (!name) continue;
    if (ts.isMethodDeclaration(m)) members.push(methodInfo(m, sf));
    else members.push({ name, kind: 'property' });
  }
  return members;
}
function implMembersFromFunction(node, sf) {
  return [{
    name: node.name.text,
    kind: 'function',
    params: node.parameters.length,
    optional: node.parameters.filter(x => x.questionToken).length,
    rest: node.parameters.some(x => x.dotDotDotToken),
    returnType: node.type ? node.type.getText(sf).replace(/\s+/g, ' ').trim() : null
  }];
}
function arrowFunctionInfo(node, sf) {
  return {
    kind: 'function',
    params: node.parameters.length,
    optional: node.parameters.filter(x => x.questionToken).length,
    rest: node.parameters.some(x => x.dotDotDotToken),
    returnType: node.type ? node.type.getText(sf).replace(/\s+/g, ' ').trim() : null
  };
}

const impl = new Map();
const classMap = new Map();
const dirs = ['src/bot/api', 'src/bot/geometry', 'src/bot/runtime', 'src/bot/data', 'src/bot/event/webwalk'];
const files = dirs.flatMap(dir => {
  const full = path.join(root, dir);
  return fs.existsSync(full) ? walk(full, f => f.endsWith('.ts') && !f.endsWith('.d.ts')) : [];
});
for (const file of files) {
  const source = sourceFile(file);
  const rel = path.relative(root, file).replaceAll(path.sep, '/');
  for (const stmt of source.statements) {
    if (ts.isClassDeclaration(stmt) && stmt.name) {
      const entry = { kind: 'class', file: rel, members: implMembersFromClass(stmt, source) };
      classMap.set(stmt.name.text, entry);
      if (hasMod(stmt, ts.SyntaxKind.ExportKeyword)) impl.set(stmt.name.text, entry);
      continue;
    }
    if (!hasMod(stmt, ts.SyntaxKind.ExportKeyword)) continue;
    if (ts.isFunctionDeclaration(stmt) && stmt.name) {
      impl.set(stmt.name.text, { kind: 'function', file: rel, members: implMembersFromFunction(stmt, source) });
    } else if (ts.isVariableStatement(stmt)) {
      for (const declaration of stmt.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name)) continue;
        const name = declaration.name.text;
        const object = unwrap(declaration.initializer);
        if (object) {
          impl.set(name, { kind: 'const-object', file: rel, members: implMembersFromObject(object, source) });
          continue;
        }
        if (declaration.initializer && ts.isArrowFunction(declaration.initializer)) {
          impl.set(name, { kind: 'function', file: rel, members: [{ name, ...arrowFunctionInfo(declaration.initializer, source) }] });
          continue;
        }
        if (declaration.initializer && ts.isNewExpression(declaration.initializer) && ts.isIdentifier(declaration.initializer.expression)) {
          impl.set(name, { kind: 'instance', file: rel, className: declaration.initializer.expression.text, members: [] });
        }
      }
    }
  }
}
for (const entry of impl.values()) {
  if (entry.kind === 'instance') {
    const target = classMap.get(entry.className);
    if (target) entry.members = target.members;
  }
}
// `events` is constructed directly in the ABI from the EventBus on/off methods.
impl.set('events', {
  kind: 'const-object',
  file: 'src/bot/runtime/abi.ts',
  members: [{ name: 'on', kind: 'method', params: 2 }, { name: 'off', kind: 'method', params: 2 }]
});

function findDtsMembers(name) {
  const source = sourceFile(path.join(root, 'packages/rs2b0t-api/index.d.ts'));
  let result = null;
  for (const stmt of source.statements) {
    if (!hasMod(stmt, ts.SyntaxKind.ExportKeyword)) continue;
    if (ts.isClassDeclaration(stmt) && stmt.name?.text === name) {
      result = { kind: 'class', members: stmt.members.map(m => {
        if (hasMod(m, ts.SyntaxKind.PrivateKeyword) || hasMod(m, ts.SyntaxKind.ProtectedKeyword)) return null;
        if (ts.isConstructorDeclaration(m)) return { name: 'constructor', kind: 'constructor', params: m.parameters.length };
        const memberName = nameOf(m);
        if (!memberName) return null;
        if (ts.isMethodDeclaration(m)) return methodInfo(m, source);
        return { name: memberName, kind: 'property' };
      }).filter(Boolean) };
    }
    if (ts.isVariableStatement(stmt)) {
      for (const declaration of stmt.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name) || declaration.name.text !== name) continue;
        if (declaration.type && ts.isTypeLiteralNode(declaration.type)) {
          result = { kind: 'const-object', members: declaration.type.members.map(m => {
            const memberName = nameOf(m);
            if (!memberName) return null;
            if (ts.isMethodSignature(m)) return methodInfo(m, source);
            return { name: memberName, kind: 'property' };
          }).filter(Boolean) };
        }
      }
    }
    if (ts.isFunctionDeclaration(stmt) && stmt.name?.text === name) {
      result = { kind: 'function', members: [{ name, ...implMembersFromFunction(stmt, source)[0] }] };
    }
  }
  return result;
}

const findings = [];
let checkedMembers = 0;
let matchedMembers = 0;
for (const entry of api.exports) {
  const declaration = findDtsMembers(entry.name);
  if (!declaration || !declaration.members.length) continue;
  const implementation = impl.get(entry.name);
  if (!implementation) {
    findings.push({ severity: 'info', export: entry.name, issue: 'no implementation declaration found in src/bot public API directories' });
    continue;
  }
  if (!implementation.members.length) {
    findings.push({ severity: 'info', export: entry.name, issue: `implementation found at ${implementation.file} but members could not be resolved` });
    continue;
  }
  const implByName = new Map();
  for (const member of implementation.members) {
    if (!implByName.has(member.name)) implByName.set(member.name, []);
    implByName.get(member.name).push(member);
  }
  const dtsByName = new Map();
  for (const member of declaration.members) {
    if (!dtsByName.has(member.name)) dtsByName.set(member.name, []);
    dtsByName.get(member.name).push(member);
  }
  for (const [memberName, methods] of dtsByName) {
    checkedMembers++;
    const implMethods = implByName.get(memberName);
    if (!implMethods) {
      findings.push({ severity: 'high', export: entry.name, member: memberName, issue: 'declared member not found in implementation' });
      continue;
    }
    matchedMembers++;
    const declaredParams = methods.map(x => x.params);
    for (const declared of methods) {
      if (declared.params === undefined) continue;
      const compatible = implMethods.find(ix => ix.params === declared.params || (declared.rest && ix.params >= declared.params));
      if (!compatible) {
        findings.push({ severity: 'medium', export: entry.name, member: memberName, issue: `parameter count differs: declaration ${declaredParams.join('/')}, implementation ${implMethods.map(x => x.params).join('/')}` });
      }
      const implReturn = implMethods.find(x => x.returnType)?.returnType;
      if (declared.returnType && implReturn && declared.returnType !== implReturn) {
        findings.push({ severity: 'info', export: entry.name, member: memberName, issue: `return type text differs: declaration ${declared.returnType}, implementation ${implReturn}` });
      }
    }
  }
  for (const extra of implementation.members) {
    if (!dtsByName.has(extra.name) && extra.kind !== 'constructor') {
      findings.push({ severity: 'info', export: entry.name, member: extra.name, issue: 'implementation member is not in the external declaration (not public)' });
    }
  }
}

let documentedExportMembers = 0;
let documentedExportMembersMatched = 0;
for (const entry of api.exports) {
  const implementation = impl.get(entry.name);
  for (const member of entry.members ?? []) {
    documentedExportMembers++;
    if (implementation?.members.some(candidate => candidate.name === member.name)) documentedExportMembersMatched++;
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  source: { repository: 'https://github.com/rs2b2t/rs2b0t', commit: api.source.commit },
  checkedMembers,
  matchedMembers,
  documentedExportMembers,
  documentedExportMembersMatched,
  findings,
  counts: {
    high: findings.filter(f => f.severity === 'high').length,
    medium: findings.filter(f => f.severity === 'medium').length,
    info: findings.filter(f => f.severity === 'info').length
  }
};
fs.mkdirSync('research', { recursive: true });
fs.writeFileSync('research/member-audit.json', JSON.stringify(report, null, 2) + '\n');
const md = [
  '# Member-level API audit',
  '',
  `Commit: \`${api.source.commit}\``,
  '',
  `Checked declaration members: ${checkedMembers}`,
  `Matched implementation members: ${matchedMembers}`,
  `Documented export members: ${documentedExportMembers}`,
  `Documented export members matched: ${documentedExportMembersMatched}`,
  '',
  '| Severity | Export | Member | Issue |',
  '| --- | --- | --- | --- |'
];
for (const finding of findings) md.push(`| ${finding.severity} | ${finding.export} | ${finding.member ?? ''} | ${finding.issue} |`);
fs.writeFileSync('research/member-audit.md', md.join('\n') + '\n');
console.log(JSON.stringify(report.counts));
console.log(`checked=${checkedMembers} matched=${matchedMembers}`);

