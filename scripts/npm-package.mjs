#!/usr/bin/env node
/**
 * Turns the two package manifests into the ones published to the public npm
 * registry under the theya-ds organization:
 *
 *   @theya/shadcn → @theya-ds/shadcn   (components, patterns, styles)
 *   @theya/tokens → @theya-ds/tokens   (token CSS/JSON/DTCG, fonts, the theya-theme CLI)
 *
 *   node scripts/npm-package.mjs            rewrite both package.json files in place (CI only)
 *   node scripts/npm-package.mjs --print    print the results, change nothing
 *
 * The @theya scope on npm belongs to someone else, so the public names live
 * under @theya-ds. An app keeps its imports (`@theya/shadcn/ui/button`) with
 * an alias:
 *
 *   "@theya/shadcn": "npm:@theya-ds/shadcn@^0.7.3"
 *
 * In the monorepo the packages keep their @theya names and @theya/shadcn stays
 * "private", so nothing reaches the public registry except through
 * .github/workflows/release.yml, which runs this on a fresh checkout right
 * before publishing. Never commit the rewritten files.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ORG = 'theya-ds';
export const REGISTRY = 'https://registry.npmjs.org/';
const REPO = 'https://github.com/msstewie-afk/theya-design-system';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const packages = [
  {
    dir: 'packages/theya-shadcn',
    from: '@theya/shadcn',
    to: `@${ORG}/shadcn`,
    edit(pkg) {
      // Dev-only workspace link; the styles inline the tokens at pack time.
      if (pkg.devDependencies) delete pkg.devDependencies['@theya/tokens'];
    },
  },
  {
    dir: 'packages/tokens',
    from: '@theya/tokens',
    to: `@${ORG}/tokens`,
    edit(pkg) {
      // build/ is git-ignored, so list what ships explicitly: npm then packs
      // these even though .gitignore excludes them. src/ and scripts/ are
      // what theya-theme reads and runs; contract/ holds the public token
      // names and deprecations (theya-theme and check-contract read it).
      pkg.files = ['build', 'contract', 'fonts', 'scripts', 'src', 'CHANGELOG.md'];
      // style-dictionary only builds the repo's own CSS; theya-theme doesn't need it.
      delete pkg.devDependencies;
    },
  },
];

const print = process.argv.includes('--print');
for (const p of packages) {
  const file = path.join(ROOT, p.dir, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (pkg.name !== p.from) throw new Error(`npm-package: ${p.dir} is ${pkg.name}, expected ${p.from}`);
  pkg.name = p.to;
  delete pkg.private;
  pkg.license ??= 'Apache-2.0';
  pkg.homepage = REPO;
  pkg.repository = { type: 'git', url: `git+${REPO}.git`, directory: p.dir };
  pkg.publishConfig = { ...pkg.publishConfig, registry: REGISTRY, access: 'public' };
  p.edit(pkg);
  const out = JSON.stringify(pkg, null, 2) + '\n';
  if (print) process.stdout.write(`--- ${p.dir}/package.json\n${out}`);
  else {
    fs.writeFileSync(file, out);
    console.log(`npm-package: ${p.to}@${pkg.version} → ${REGISTRY}`);
  }
}
