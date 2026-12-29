import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SITE_ROOT = process.argv[2] ? path.resolve(process.argv[2]) : null;
const BRAND_ROOT = path.join(REPO_ROOT, "brand");
const EXTENSION_ROOT = path.join(REPO_ROOT, "wxt-dev-wxt");
const ICON_ROOT = path.join(EXTENSION_ROOT, "public", "icon");
const GENERATED_ROOT = path.join(REPO_ROOT, "docs", "brand", "assets");
const PYTHON = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
const SIZES = [16, 32, 48, 96, 128];

async function render(page, svgPath, width, height, outputPath, format) {
  const svg = await readFile(svgPath, "utf8");
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  await page.setViewportSize({ width, height });
  await page.setContent(
    `<style>html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}img{display:block;width:${width}px;height:${height}px}</style><img alt="" src="${src}">`,
  );
  await page.locator("img").evaluate((image) => image.decode());

  if (format === "png") {
    await page.screenshot({ path: outputPath, omitBackground: true });
    return;
  }

  const bytes = await page.evaluate(async () => {
    const image = document.querySelector("img");
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext("2d").drawImage(image, 0, 0);
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.92),
    );
    if (!blob) throw new Error("The browser could not encode the WebP artwork");
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });
  await writeFile(outputPath, Buffer.from(bytes));
}

async function renderSet(browser, sourceRoot, outputRoot, alsoFavicon = false) {
  const artwork = [
    { name: "brand-mark", width: 512, height: 512 },
    { name: "brand-wordmark", width: 1100, height: 240 },
    { name: "brand-wordmark-dark", width: 1100, height: 240 },
    { name: "social-card", width: 1200, height: 630 },
  ];
  const page = await browser.newPage();
  try {
    for (const { name, width, height } of artwork) {
      const svgPath = path.join(sourceRoot, `${name}.svg`);
      await mkdir(outputRoot, { recursive: true });
      await render(page, svgPath, width, height, path.join(outputRoot, `${name}.png`), "png");
      await render(page, svgPath, width, height, path.join(outputRoot, `${name}.webp`), "webp");
    }

    if (outputRoot === GENERATED_ROOT) {
      const svgPath = path.join(sourceRoot, "brand-mark.svg");
      await copyFile(svgPath, path.join(ICON_ROOT, "brand-mark.svg"));
      for (const size of SIZES) {
        await render(page, svgPath, size, size, path.join(ICON_ROOT, `${size}.png`), "png");
      }
      await copyFile(path.join(ICON_ROOT, "128.png"), path.join(REPO_ROOT, "store-assets", "chrome", "store-icon-128.png"));
    }

    if (alsoFavicon) {
      await copyFile(path.join(sourceRoot, "brand-mark.svg"), path.join(SITE_ROOT, "src", "assets", "favicon.svg"));
    }
  } finally {
    await page.close();
  }
}

async function main() {
  if (SITE_ROOT) {
    const siteIndex = path.join(SITE_ROOT, "index.html");
    try {
      await readFile(siteIndex);
    } catch (error) {
      throw new Error(`The optional website path does not contain index.html: ${SITE_ROOT}`, { cause: error });
    }
    const siteAssets = path.join(SITE_ROOT, "src", "assets", "branding");
    await mkdir(siteAssets, { recursive: true });
    for (const name of ["brand-mark.svg", "brand-wordmark.svg", "brand-wordmark-dark.svg", "social-card.svg"]) {
      await copyFile(path.join(BRAND_ROOT, name), path.join(siteAssets, name));
    }
  }

  await mkdir(GENERATED_ROOT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    await renderSet(browser, BRAND_ROOT, GENERATED_ROOT);
    if (SITE_ROOT) {
      await renderSet(
        browser,
        path.join(SITE_ROOT, "src", "assets", "branding"),
        path.join(SITE_ROOT, "src", "assets", "branding"),
        true,
      );
    }
  } finally {
    await browser.close();
  }
  console.log(`Brand assets rendered${SITE_ROOT ? ` for ${SITE_ROOT}` : ""}.`);
}

main().catch((error) => {
  console.error("Could not render brand assets:", error);
  process.exitCode = 1;
});
