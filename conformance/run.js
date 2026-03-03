#!/usr/bin/env node

'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function fail(msg) {
  process.stderr.write(`${msg}\n`);
  process.exit(1);
}

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function listCaseDirs(casesDir) {
  return fs
    .readdirSync(casesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

function stableStringify(x) {
  function normalize(v) {
    if (Array.isArray(v)) return v.map(normalize);
    if (v && typeof v === 'object') {
      const out = {};
      const keys = Object.keys(v).sort();
      for (const k of keys) out[k] = normalize(v[k]);
      return out;
    }
    return v;
  }

  return JSON.stringify(normalize(x));
}

function runCase({ ontopCmd, casesDir, caseId }) {
  const caseDir = path.join(casesDir, caseId);
  const graphPath = path.join(caseDir, 'graph.json');
  const rulesPath = path.join(caseDir, 'rules.json');
  const expectedPath = path.join(caseDir, 'expected.json');

  const expected = readJson(expectedPath);

  const child = spawnSync(ontopCmd.command, [...ontopCmd.args, 'validate', '--graph', graphPath, '--rules', rulesPath], {
    encoding: 'utf8',
  });

  if (child.error) {
    fail(`case ${caseId}: failed to execute validator: ${child.error.message}`);
  }

  const actualExit = child.status;
  let actual;
  try {
    actual = JSON.parse(child.stdout || '');
  } catch {
    fail(`case ${caseId}: validator did not emit valid JSON on stdout`);
  }

  if (child.stderr && child.stderr.trim().length > 0) {
    fail(`case ${caseId}: expected empty stderr, got: ${child.stderr.trim()}`);
  }

  if (actualExit !== expected.exitCode) {
    fail(`case ${caseId}: exit code mismatch\nexpected: ${expected.exitCode}\nactual:   ${actualExit}`);
  }

  if (stableStringify(actual) !== stableStringify(expected)) {
    fail(
      `case ${caseId}: output mismatch\nexpected: ${stableStringify(expected)}\nactual:   ${stableStringify(actual)}`
    );
  }
}

function main() {
  const root = path.resolve(__dirname);
  const casesDir = path.join(root, 'cases');

  const ontopPath = process.env.ONTOP_CMD || path.resolve(root, '../../trood-ontop-interface/bin/ontop.js');
  if (!fs.existsSync(ontopPath)) {
    fail(`ontop command not found: ${ontopPath} (set ONTOP_CMD to override)`);
  }

  const ontopCmd = path.extname(ontopPath) === '.js'
    ? { command: 'node', args: [ontopPath] }
    : { command: ontopPath, args: [] };

  const caseIds = listCaseDirs(casesDir);
  if (caseIds.length === 0) {
    fail('no conformance cases found');
  }

  for (const caseId of caseIds) {
    runCase({ ontopCmd, casesDir, caseId });
  }
}

main();
