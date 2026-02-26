import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const OUTPUT_DIR = join(__dirname, '..', 'figma-exports');

if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function captureComponents() {
  console.log('🚀 Starting automated component export...\n');
  
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  try {
    console.log('📱 Opening showcase page...');
    await page.goto('http://localhost:5173/?showcase=true', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    await page.waitForTimeout(3000);

    console.log('\n📸 Capturing components...\n');

    const componentIds = [
      { id: 'button-variants', category: 'buttons', name: 'button-variants' },
      { id: 'button-sizes', category: 'buttons', name: 'button-sizes' },
      { id: 'button-icons', category: 'buttons', name: 'button-icons' },
      { id: 'card-basic', category: 'cards', name: 'card-basic' },
      { id: 'card-stats', category: 'cards', name: 'card-stats' },
      { id: 'badge-variants', category: 'badges', name: 'badge-variants' },
      { id: 'avatar-examples', category: 'avatars', name: 'avatar-examples' },
      { id: 'form-switch', category: 'forms', name: 'form-switch' },
      { id: 'form-checkbox', category: 'forms', name: 'form-checkbox' },
      { id: 'form-radio', category: 'forms', name: 'form-radio' },
      { id: 'form-input', category: 'forms', name: 'form-input' },
      { id: 'form-slider', category: 'forms', name: 'form-slider' },
      { id: 'progress-bars', category: 'progress', name: 'progress-bars' },
      { id: 'alert-info', category: 'alerts', name: 'alert-info' },
      { id: 'tabs-component', category: 'tabs', name: 'tabs-component' },
      { id: 'accordion-component', category: 'accordion', name: 'accordion-component' },
      { id: 'breadcrumb-component', category: 'breadcrumb', name: 'breadcrumb-component' },
      { id: 'skeleton-loader', category: 'skeleton', name: 'skeleton-loader' },
      { id: 'table-component', category: 'table', name: 'table-component' },
      { id: 'separator-component', category: 'separator', name: 'separator-component' },
      { id: 'tooltip-component', category: 'tooltip', name: 'tooltip-component' },
      { id: 'calendar-component', category: 'calendar', name: 'calendar-component' },
    ];

    let successCount = 0;
    let errorCount = 0;

    for (const component of componentIds) {
      try {
        const element = await page.locator(`#${component.id}`);
        
        if (await element.isVisible()) {
          await element.scrollIntoViewIfNeeded();
          await page.waitForTimeout(500);
          
          const categoryDir = join(OUTPUT_DIR, component.category);
          if (!existsSync(categoryDir)) {
            mkdirSync(categoryDir, { recursive: true });
          }
          
          const outputPath = join(categoryDir, `${component.name}.png`);
          await element.screenshot({
            path: outputPath,
            type: 'png'
          });
          
          console.log(`✅ ${component.category}/${component.name}.png`);
          successCount++;
        } else {
          console.log(`⚠️  ${component.name} - not visible`);
          errorCount++;
        }
      } catch (error) {
        console.log(`❌ ${component.name} - ${error.message}`);
        errorCount++;
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log(`✨ Export complete!`);
    console.log(`✅ Successfully exported: ${successCount} components`);
    if (errorCount > 0) {
      console.log(`⚠️  Errors: ${errorCount}`);
    }
    console.log(`📁 Output folder: ${OUTPUT_DIR}`);
    console.log('='.repeat(60) + '\n');

    if (successCount > 0) {
      console.log('🎨 Next steps:');
      console.log('   1. Open the "figma-exports" folder');
      console.log('   2. Drag and drop all images into Figma');
      console.log('   3. Organize in your asset library!\n');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   - Make sure dev server is running: npm run dev');
    console.log('   - Check that http://localhost:5173 is accessible');
    console.log('   - Try reloading the showcase page manually\n');
  } finally {
    await browser.close();
  }
}

captureComponents().catch(console.error);
