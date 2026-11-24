const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

function copyRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach((child) => {
      copyRecursiveSync(path.join(src, child), path.join(dest, child));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

async function prepare() {
  console.log('--- Preparing .open-next for Cloudflare Pages ---');

  // 1. Copy assets to .open-next root so static assets like /_next/... are at root
  if (fs.existsSync('.open-next/assets')) {
    console.log('Copying .open-next/assets to .open-next root...');
    copyRecursiveSync('.open-next/assets', '.open-next');
  }

  // 2. Patch server handler to eliminate Next.js dev-only file-logger's synchronous disk operations
  const handlerPath = '.open-next/server-functions/default/handler.mjs';
  if (fs.existsSync(handlerPath)) {
    let content = fs.readFileSync(handlerPath, 'utf8');
    const target = 'var _fs=_interop_require_default(require("fs")),_path=_interop_require_default(require("path"));';
    const stub = 'var _fs={default:{mkdirSync(){},writeFileSync(){},existsSync(){return true;},appendFileSync(){}}},_path={default:{join(...a){return a.join("/");},dirname(p){return p;}}};';
    if (content.includes(target)) {
      content = content.replace(target, stub);
      fs.writeFileSync(handlerPath, content);
      console.log('✓ Patched dev file-logger in handler.mjs');
    }
  }

  // 3. Bundle worker.js into self-contained _worker.js for Cloudflare Pages runtime
  if (fs.existsSync('.open-next/worker.js')) {
    console.log('Bundling .open-next/worker.js -> .open-next/_worker.js with esbuild...');
    const nodeBuiltins = [
      'assert', 'async_hooks', 'buffer', 'child_process', 'cluster', 'crypto',
      'dgram', 'dns', 'domain', 'events', 'fs', 'fs/promises', 'http', 'http2',
      'https', 'module', 'net', 'os', 'path', 'perf_hooks', 'process', 'punycode',
      'querystring', 'readline', 'repl', 'stream', 'stream/promises', 'string_decoder',
      'timers', 'timers/promises', 'tls', 'trace_events', 'tty', 'url', 'util',
      'v8', 'vm', 'wasi', 'worker_threads', 'zlib'
    ];
    const externals = [
      ...nodeBuiltins,
      ...nodeBuiltins.map(m => 'node:' + m),
      'cloudflare:*',
      'workerd:*'
    ];

    await esbuild.build({
      entryPoints: ['.open-next/worker.js'],
      bundle: true,
      minify: true,
      legalComments: 'none',
      outfile: '.open-next/_worker.js',
      format: 'esm',
      platform: 'node',
      target: 'es2022',
      external: externals,
      mainFields: ['module', 'main'],
      conditions: ['workerd', 'worker', 'browser', 'import'],
      banner: {
        js: `import { createRequire as __esbuild_createRequire } from "node:module";\nconst require = __esbuild_createRequire("/");\n`
      }
    });
    console.log('✓ Bundled and minified _worker.js successfully');
  }

  // 4. Configure _routes.json so Cloudflare Pages serves static files directly and routes everything else to _worker.js
  const excludes = ['/_next/static/*'];

  if (fs.existsSync('public')) {
    const entries = fs.readdirSync('public', { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
      if (entry.isDirectory()) {
        excludes.push(`/${entry.name}/*`);
      } else {
        excludes.push(`/${entry.name}`);
      }
    }
  }

  const routes = {
    version: 1,
    include: ['/*'],
    exclude: excludes.slice(0, 95) // Cloudflare allows max 100 rules
  };
  fs.writeFileSync('.open-next/_routes.json', JSON.stringify(routes, null, 2));
  console.log(`✓ Created .open-next/_routes.json with ${routes.exclude.length} non-overlapping excluded static paths`);

  // 5. Copy _redirects and _headers if present
  if (fs.existsSync('public/_redirects')) {
    fs.copyFileSync('public/_redirects', '.open-next/_redirects');
  }
  if (fs.existsSync('public/_headers')) {
    fs.copyFileSync('public/_headers', '.open-next/_headers');
  }

  console.log('✓ Successfully prepared .open-next for Cloudflare Pages');
}

prepare().catch(err => {
  console.error('Preparation failed:', err);
  process.exit(1);
});
