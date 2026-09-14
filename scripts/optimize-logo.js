const sharp = require("sharp");
const path = require("path");

const src = path.join(__dirname, "..", "AG_Web_logo.png");
const out = path.join(__dirname, "..", "assets", "images");

async function run() {
  await sharp(src)
    .resize({ width: 800, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(out, "logo-800.png"));
  await sharp(src)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(path.join(out, "logo-800.webp"));
  await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(out, "logo-1600.webp"));
  await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(out, "logo-1600.png"));
  await sharp(src)
    .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(out, "apple-touch-icon.png"));
  await sharp(src)
    .resize(32, 32, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(out, "favicon-32.png"));
  await sharp(src)
    .resize(48, 48, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(out, "favicon-48.png"));
  await sharp(src)
    .resize(1200, 630, { fit: "contain", background: { r: 245, g: 248, b: 252, alpha: 1 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(out, "og-image.png"));
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
