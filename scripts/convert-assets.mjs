/**
 * usage: node scripts/convert-assets.mjs
 */
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

const ASSETS_DIR = path.join(process.cwd(), 'assets');

async function convert() {
    if (!fs.existsSync(ASSETS_DIR)) {
        console.error('Assets directory not found:', ASSETS_DIR);
        process.exit(1);
    }

    const browser = await puppeteer.launch({
        headless: "new",
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    const files = fs.readdirSync(ASSETS_DIR).filter(file => file.endsWith('.svg'));

    if (files.length === 0) {

    }

    for (const file of files) {
        const filePath = path.join(ASSETS_DIR, file);
        const content = fs.readFileSync(filePath, 'utf8');

        // Simple regex to extract width and height from svg tag
        const widthMatch = content.match(/width="(\d+)"/);
        const heightMatch = content.match(/height="(\d+)"/);

        if (!widthMatch || !heightMatch) {
            continue;
        }

        const width = parseInt(widthMatch[1]);
        const height = parseInt(heightMatch[1]);

        try {
            await page.setViewport({ width, height, deviceScaleFactor: 1 });
            await page.goto(`file://${filePath}`, { waitUntil: 'networkidle0' });

            const pngFilename = file.replace('.svg', '.png');
            const outputPath = path.join(ASSETS_DIR, pngFilename);

            await page.screenshot({ path: outputPath, omitBackground: true });
        } catch (e) {
            console.error(`Failed to convert ${file}:`, e);
        }
    }

    await browser.close();
}

convert();
