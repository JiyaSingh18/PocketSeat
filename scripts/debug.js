import { chromium } from 'playwright';

async function debugShowcase() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  
  console.log('Opening showcase...');
  await page.goto('http://localhost:5173/?showcase=true', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  await page.screenshot({ path: 'debug-full-page.png', fullPage: true });
  console.log('Screenshot saved to debug-full-page.png');
  
  const html = await page.content();
  console.log('Page loaded, HTML length:', html.length);
  
  await page.waitForTimeout(5000);
  await browser.close();
}

debugShowcase();
