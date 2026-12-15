import { createServer } from 'node:http';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

const targets = [
  { lang: 'zh', route: '/cv/print/', out: 'resume-zh.pdf' },
  { lang: 'en', route: '/en/cv/print/', out: 'resume-en.pdf' },
  { lang: 'zh', route: '/roles/print/llm/', out: 'roles/resume-llm.pdf' },
  { lang: 'zh', route: '/roles/print/algo/', out: 'roles/resume-algo.pdf' },
  { lang: 'zh', route: '/roles/print/embedded/', out: 'roles/resume-embedded.pdf' },
];

function findBrowser() {
  const explicit = process.env.CHROME_PATH;
  if (explicit && existsSync(explicit)) return explicit;

  const candidates = [];
  if (process.platform === 'win32') {
    for (const base of [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]) {
      if (!base) continue;
      candidates.push(
        path.join(base, 'Google/Chrome/Application/chrome.exe'),
        path.join(base, 'Microsoft/Edge/Application/msedge.exe'),
      );
    }
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/opt/google/chrome/chrome',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/snap/bin/chromium',
    );
  }

  // Playwright 已下载的 Chromium（服务器本地测试/离线构建用）
  const pwRoot = path.join(process.env.HOME || '', '.cache', 'ms-playwright');
  if (existsSync(pwRoot)) {
    for (const dir of readdirSync(pwRoot).filter((d) => d.startsWith('chromium-')).sort().reverse()) {
      for (const rel of ['chrome-linux64/chrome', 'chrome-linux/chrome', 'chrome-win/chrome.exe']) {
        candidates.unshift(path.join(pwRoot, dir, rel));
      }
    }
  }

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }

  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome']) {
    const which = spawnSync(process.platform === 'win32' ? 'where' : 'which', [name], { encoding: 'utf8' });
    const found = (which.stdout || '').split(/\r?\n/).map((s) => s.trim()).find(Boolean);
    if (which.status === 0 && found && existsSync(found)) return found;
  }

  throw new Error('未找到 Chrome/Chromium。请安装浏览器或设置环境变量 CHROME_PATH 后重试。');
}


function ensureCjkFonts() {
  if (process.platform !== 'linux' || !process.env.CI) return;
  const check = spawnSync('fc-list', [':lang=zh'], { encoding: 'utf8' });
  if (check.status === 0 && (check.stdout || '').trim()) return;
  console.log('未检测到中文字体，安装 fonts-noto-cjk…');
  const result = spawnSync(
    'sudo',
    ['bash', '-lc', 'apt-get update && apt-get install -y fonts-noto-cjk'],
    { stdio: 'inherit' },
  );
  if (result.status !== 0) {
    console.warn('中文字体安装失败，PDF 中文可能显示异常');
  }
}

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function startStaticServer(rootDir) {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
      const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
      let filePath = path.join(rootDir, safePath);
      if (!filePath.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      let info = await stat(filePath).catch(() => null);
      if (!info) {
        const indexPath = path.join(filePath, 'index.html');
        if (existsSync(indexPath)) {
          filePath = indexPath;
          info = await stat(filePath);
        }
      } else if (info.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        info = await stat(filePath).catch(() => null);
      }
      if (!info) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const body = await readFile(filePath);
      res.writeHead(200, {
        'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream',
        'Content-Length': body.length,
        'Cache-Control': 'no-store',
      });
      res.end(body);
    } catch (error) {
      res.writeHead(500);
      res.end(String(error));
    }
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });
}

async function main() {
  if (!existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('dist/ 不存在，请先运行 astro build');
  }
  ensureCjkFonts();
  const executablePath = findBrowser();
  const { server, port } = await startStaticServer(distDir);
  let browser;
  let failed = false;

  try {
    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
      protocolTimeout: 120000,
    });

    for (const target of targets) {
      const outPath = path.join(distDir, target.out);
      const url = `http://127.0.0.1:${port}${target.route}`;
      await rm(outPath, { force: true });
      const page = await browser.newPage();
      try {
        await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
        await page.evaluate(async () => {
          await document.fonts.ready;
        });
        await page.pdf({
          path: outPath,
          printBackground: true,
          preferCSSPageSize: true,
        });
        const { size } = await stat(outPath);
        await mkdir(path.join(root, 'public', path.dirname(target.out)), { recursive: true });
        await writeFile(path.join(root, 'public', target.out), await readFile(outPath));
        console.log(`✓ ${target.out} (${(size / 1024).toFixed(0)} KB)`);
      } catch (error) {
        console.error(`生成 ${target.out} 失败：${error instanceof Error ? error.message : error}`);
        failed = true;
      } finally {
        await page.close();
      }
    }
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (failed) process.exit(1);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
