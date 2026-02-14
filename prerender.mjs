import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const port = 4173;

const routes = [
    '/',
    '/hotel',
    '/restaurant',
    '/gym',
    '/contact'
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServerReady(url, timeoutMs = 20000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            const res = await fetch(url, { method: 'GET' });
            if (res.ok) return;
        } catch {
            // ignore until ready
        }
        await sleep(300);
    }
    throw new Error(`Preview server not ready at ${url} within ${timeoutMs}ms`);
}

async function prerender() {
    console.log('Starting preview server for pre-rendering...');

    // Start the preview server
    const preview = spawn('npm', ['run', 'preview', '--', '--port', port.toString(), '--strictPort'], {
        stdio: 'inherit',
        shell: true
    });

    let exitCode = 0;
    let browser;

    try {
        await waitForServerReady(`http://localhost:${port}/`);

        browser = await puppeteer.launch({
            headless: true,
            // Required in many CI/sandbox environments
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        for (const route of routes) {
            const page = await browser.newPage();
            page.setDefaultNavigationTimeout(30000);
            page.setDefaultTimeout(30000);

            // Prevent third-party embeds (e.g., Google Maps) from keeping the network “busy” forever.
            await page.setRequestInterception(true);
            page.on('request', (req) => {
                const url = req.url();
                const isAllowed =
                    url.startsWith(`http://localhost:${port}`) ||
                    url.startsWith('data:') ||
                    url.startsWith('blob:');
                if (!isAllowed) return req.abort();
                return req.continue();
            });

            const url = `http://localhost:${port}${route}`;
            console.log(`Pre-rendering: ${url}`);

            // networkidle0 can hang forever on pages with external iframes/scripts.
            await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

            // small wait for client render
            await sleep(250);

            const content = await page.content();

            const fileName = route === '/' ? 'index.html' : path.join(route.substring(1), 'index.html');
            const filePath = path.join(distDir, fileName);

            const dir = path.dirname(filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            fs.writeFileSync(filePath, content);
            console.log(`Saved ${fileName}`);

            await page.close();
        }

        console.log('Pre-rendering complete.');
    } catch (error) {
        exitCode = 1;
        console.error('Error during pre-rendering:', error);
    } finally {
        try {
            if (browser) await browser.close();
        } catch {
            // ignore
        }

        try {
            if (preview && !preview.killed) preview.kill('SIGTERM');
        } catch {
            // ignore
        }

        // Give the preview process a moment to exit cleanly.
        await sleep(500);
        process.exit(exitCode);
    }
}

prerender();
