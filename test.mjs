import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();

console.log('🧪 Running Beatreel Validation & Test Suite...\n');

let failed = 0;
function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failed++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. Verify Metadata files
console.log('\n--- Metadata & Governance Verification ---');
const licensePath = path.join(rootDir, 'LICENSE');
assert(fs.existsSync(licensePath), 'LICENSE exists');
const licenseText = fs.readFileSync(licensePath, 'utf8');
assert(licenseText.includes('MIT License'), 'LICENSE is MIT');
assert(licenseText.includes('Abdullah Formuli'), 'LICENSE copyright belongs to Abdullah Formuli');
assert(!licenseText.toLowerCase().includes('anand'), 'LICENSE has no upstream author references');

const maintainersPath = path.join(rootDir, 'MAINTAINERS.md');
assert(fs.existsSync(maintainersPath), 'MAINTAINERS.md exists');
const maintainersText = fs.readFileSync(maintainersPath, 'utf8');
assert(
  maintainersText.includes('Maintained solely by Abdullah Formuli. No external contributions accepted.'),
  'MAINTAINERS.md enforces sole maintainer rule'
);

const packagePath = path.join(rootDir, 'package.json');
assert(fs.existsSync(packagePath), 'package.json exists');
const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
assert(pkg.name === 'beatreel', 'package.json name is beatreel');
assert(pkg.author === 'Abdullah Formuli <authrainmedia@gmail.com>', 'package.json author is Abdullah Formuli');
assert(pkg.license === 'MIT', 'package.json license is MIT');
assert(pkg.repository.url.includes('authrain-cloud-abdullahformuli/Beatreel'), 'package.json repo URL is correct');

const citationPath = path.join(rootDir, 'CITATION.cff');
assert(fs.existsSync(citationPath), 'CITATION.cff exists');
const citationText = fs.readFileSync(citationPath, 'utf8');
assert(citationText.includes('family-names: "Formuli"'), 'CITATION.cff has Formuli');
assert(citationText.includes('authrain-cloud-abdullahformuli/Beatreel'), 'CITATION.cff URL is correct');

const readmePath = path.join(rootDir, 'README.md');
assert(fs.existsSync(readmePath), 'README.md exists');
const readmeText = fs.readFileSync(readmePath, 'utf8');
assert(readmeText.includes('authrain-cloud-abdullahformuli/Beatreel'), 'README.md has updated repo links');
assert(readmeText.includes('Maintained solely by Abdullah Formuli. No external contributions accepted.'), 'README.md has maintainer notice');
assert(!readmeText.toLowerCase().includes('anand-reddi'), 'README.md has no old repo URLs');

// 2. Verify Architecture & File Integrity
console.log('\n--- Architecture & Core Files Verification ---');
const requiredFiles = [
  'beatreel',
  'beatreel.py',
  'core/__init__.py',
  'core/voice.py',
  'core/sound.py',
  'core/music.py',
  'core/pronounce.py',
  'core/icons.py',
  'core/lexicon.json',
  'engine/style.css',
  'engine/avatar.js',
  'engine/beats.js',
  'engine/kit.js',
  'setup.sh',
  'SKILL.md',
  'AGENTS.md',
  'docs/tour.mp4',
  'docs/coffee.mp4'
];

for (const file of requiredFiles) {
  assert(fs.existsSync(path.join(rootDir, file)), `File exists: ${file}`);
}

// 3. Verify Python Syntax
console.log('\n--- Syntax Compilation Verification ---');
try {
  execSync('python3 -m py_compile beatreel.py core/*.py', { stdio: 'pipe' });
  assert(true, 'Python source files compile cleanly without syntax errors');
} catch (e) {
  assert(false, `Python compilation failed: ${e.message}`);
} finally {
  // clean pycache
  try {
    fs.rmSync(path.join(rootDir, '__pycache__'), { recursive: true, force: true });
    fs.rmSync(path.join(rootDir, 'core', '__pycache__'), { recursive: true, force: true });
  } catch {}
}

// 4. Verify JSON files
console.log('\n--- JSON Integrity Verification ---');
const jsonFiles = [
  'core/lexicon.json',
  'examples/coffee/coffee.json',
  'examples/cold-battery/cold-battery.json',
  'examples/tour/tour.json'
];

for (const jf of jsonFiles) {
  try {
    const raw = fs.readFileSync(path.join(rootDir, jf), 'utf8');
    const parsed = JSON.parse(raw);
    assert(parsed && typeof parsed === 'object', `Valid JSON: ${jf}`);
  } catch (err) {
    assert(false, `Invalid JSON in ${jf}: ${err.message}`);
  }
}

console.log('\n========================================');
if (failed === 0) {
  console.log('🎉 ALL TESTS PASSED SUCCESSFULLY!');
  process.exit(0);
} else {
  console.error(`💥 ${failed} TEST(S) FAILED!`);
  process.exit(1);
}
