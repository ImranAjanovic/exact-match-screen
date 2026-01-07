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

async function prerender() {
    console.log('Starting preview server for pre-rendering...');

    // Start the preview server
    const preview = spawn('npm', ['run', 'preview', '--', '--port', port.toString()], {
        stdio: 'inherit',
        shell: true
    });

    // Give the server time to start
    await new Promise(resolve => setTimeout(resolve, 3000));

    try {
        const browser = await puppeteer.launch({ headless: true });

        for (const route of routes) {
            const page = await browser.newPage();

            // Navigate to the route
            const url = `http://localhost:${port}${route}`;
            console.log(`Pre-rendering: ${url}`);

            // Wait for network idle to ensure everything is loaded
            await page.goto(url, { waitUntil: 'networkidle0' });

            // extra wait to be safe for hydration
            await new Promise(r => setTimeout(r, 500));

            const content = await page.content();

            // Determine output path
            // For root '/', save to index.html
            // For others, e.g. /hotel, save to hotel/index.html
            const fileName = route === '/' ? 'index.html' : path.join(route.substring(1), 'index.html');
            const filePath = path.join(distDir, fileName);

            // Ensure directory exists
            const dir = path.dirname(filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            fs.writeFileSync(filePath, content);
            console.log(`Saved ${fileName}`);

            await page.close();
        }

        await browser.close();
        console.log('Pre-rendering complete.');

    } catch (error) {
        console.error('Error during pre-rendering:', error);
        process.exit(1);
    } finally {
        // Kill the preview server
        preview.kill();
        // Force kill if necessary (often needed for child processes on some OS)
        process.exit(0);
    }
}

prerender();
