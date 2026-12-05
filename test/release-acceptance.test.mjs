import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));

function resolveRelativeLinks(markdown, baseFile) {
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const target of links) {
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(baseFile), target.split('#')[0]);
    assert.ok(fs.existsSync(resolved), `broken link ${target} in ${path.relative(ROOT, baseFile)}`);
  }
}

test('package manifest ships every allowlisted file', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'release-acceptance');
  assert.equal(pkg.license, 'Apache-2.0');
  for (const relative of pkg.files) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `missing file: ${relative}`);
  }
});

test('SKILL.md and README.md frontmatter and links are valid', () => {
  const skillPath = path.join(ROOT, 'SKILL.md');
  const readmePath = path.join(ROOT, 'README.md');
  const skill = fs.readFileSync(skillPath, 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(skill, /^---\r?\n[\s\S]*?^name:\s*release-acceptance\s*$[\s\S]*?\r?\n---/m);
  resolveRelativeLinks(skill, skillPath);
  resolveRelativeLinks(readme, readmePath);
});

test('release policy and evidence templates align across tiers and scorecard dimensions', () => {
  const policy = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/release-policy.json'), 'utf8'));
  const evidence = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/release-evidence-template.json'), 'utf8'));
  assert.equal(policy.schemaVersion, 1);
  assert.deepEqual(policy.changeTypes, ['bugfix', 'feature', 'major']);
  const totalWeight = policy.scorecard.dimensions.reduce((sum, dim) => sum + dim.weight, 0);
  assert.equal(totalWeight, 100);
  for (const dim of policy.scorecard.dimensions) {
    assert.ok(Object.hasOwn(evidence.scorecard, dim.id), `evidence missing dimension ${dim.id}`);
  }
  for (const reqKey of policy.tiers[evidence.changeType].requiredEvidence) {
    assert.ok(Object.hasOwn(evidence.evidence, reqKey), `evidence missing ${reqKey}`);
  }
});

test('no personal home paths or private emails appear in shipped files', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const relative of pkg.files) {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    assert.doesNotMatch(content, /\/Users\/|C:\\Users\\|@gmail\.com|@yahoo\.com/i, relative);
  }
});
