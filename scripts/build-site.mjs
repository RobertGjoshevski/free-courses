import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT_DIR, '_site');

/**
 * Register every course that should be built and published under /courses/<slug>/.
 * - For Vite / React / Node courses: set buildCmd (e.g. 'npm run build') and distDir ('dist').
 * - For pure static HTML courses: set buildCmd to null and distDir to '.'.
 */
const COURSE_BUILDS = [
  {
    slug: 'truck-dispatching',
    dir: 'Truck Dispatching',
    buildCmd: 'npm run build',
    distDir: 'dist',
  },
  {
    slug: 'plc-tia-portal',
    dir: 'PLC Programing TIA',
    buildCmd: 'npm run build',
    distDir: 'dist',
  },
  {
    slug: 'macedonian-indonesian',
    dir: 'Macedonian from Indonesian',
    buildCmd: 'npm run build',
    distDir: 'dist',
  },
  {
    slug: 'indonesian-balinese',
    dir: 'Indonesian and Balinese from Macedonian',
    buildCmd: 'npm run build',
    distDir: 'dist',
  },
];

const HUB_FILES = ['index.html', 'styles.css', 'courses.js', 'supabase-config.js', 'app.js'];

function run(cmd, cwd) {
  console.log(`\n> [${path.basename(cwd)}] ${cmd}`);
  execSync(cmd, { cwd, stdio: 'inherit' });
}

// 1. Clean output directory
fs.rmSync(SITE_DIR, { recursive: true, force: true });
fs.mkdirSync(path.join(SITE_DIR, 'courses'), { recursive: true });

// 2. Copy hub mini-website files & assets
const buildVersion = Date.now().toString(36);
for (const file of HUB_FILES) {
  const src = path.join(ROOT_DIR, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing hub file: ${src}`);
  }
  const dest = path.join(SITE_DIR, file);
  if (file === 'index.html') {
    const html = fs
      .readFileSync(src, 'utf8')
      .replace('./styles.css', `./styles.css?v=${buildVersion}`)
      .replace('./courses.js', `./courses.js?v=${buildVersion}`)
      .replace('./supabase-config.js', `./supabase-config.js?v=${buildVersion}`)
      .replace('./app.js', `./app.js?v=${buildVersion}`);
    fs.writeFileSync(dest, html, 'utf8');
  } else {
    fs.copyFileSync(src, dest);
  }
}

fs.cpSync(path.join(ROOT_DIR, 'assets'), path.join(SITE_DIR, 'assets'), {
  recursive: true,
});

// Copy CNAME if added later for FreeCourses.rgsoft.org
const cnamePath = path.join(ROOT_DIR, 'CNAME');
if (fs.existsSync(cnamePath)) {
  fs.copyFileSync(cnamePath, path.join(SITE_DIR, 'CNAME'));
}

// Disable Jekyll processing on GitHub Pages
fs.writeFileSync(path.join(SITE_DIR, '.nojekyll'), '');

// 3. Build and copy each course into _site/courses/<slug>/
const skipInstall = process.env.SKIP_INSTALL === '1';

for (const course of COURSE_BUILDS) {
  const courseDir = path.join(ROOT_DIR, course.dir);
  if (!fs.existsSync(courseDir)) {
    throw new Error(`Course directory not found: ${courseDir}`);
  }

  if (course.buildCmd) {
    const hasNodeModules = fs.existsSync(path.join(courseDir, 'node_modules'));
    if (!hasNodeModules && !skipInstall) {
      const hasLock = fs.existsSync(path.join(courseDir, 'package-lock.json'));
      run(hasLock ? 'npm ci' : 'npm install', courseDir);
    }
    run(course.buildCmd, courseDir);
  }

  const builtDir = path.join(courseDir, course.distDir);
  if (!fs.existsSync(builtDir)) {
    throw new Error(`Expected built course output at: ${builtDir}`);
  }

  const destDir = path.join(SITE_DIR, 'courses', course.slug);
  fs.cpSync(builtDir, destDir, { recursive: true });
  console.log(`Packed course "${course.slug}" -> ${path.relative(ROOT_DIR, destDir)}`);
}

console.log(`\nSite successfully assembled in ${path.relative(ROOT_DIR, SITE_DIR)}/`);
