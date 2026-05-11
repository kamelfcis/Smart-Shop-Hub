const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

/**
 * Add watermark text to image using sharp
 * @param {string} imagePath - Path to the uploaded image
 * @param {string} watermarkText - Text to add as watermark (e.g., "© YADAWY")
 * @param {Object} options - Watermark options
 * @returns {Promise<string>} - Path to watermarked image
 */
async function addWatermark(imagePath, watermarkText = '© YADAWY', options = {}) {
  try {
    const {
      position = 'bottom-right',
      fontSize = 40,
      opacity = 0.7,
      color = '#FFFFFF',
    } = options;

    // Get image metadata
    const metadata = await sharp(imagePath).metadata();
    const width = metadata.width;
    const height = metadata.height;

    // Create SVG watermark
    const svgImage = createWatermarkSvg(watermarkText, width, height, position, fontSize, opacity, color);

    // Write to temp file, then replace original
    const tempPath = imagePath + '.tmp';
    await sharp(imagePath)
      .composite([
        {
          input: Buffer.from(svgImage),
          top: 0,
          left: 0,
        },
      ])
      .toFile(tempPath);

    // Replace original with watermarked version
    fs.renameSync(tempPath, imagePath);

    return imagePath;
  } catch (err) {
    console.error('Watermark error:', err);
    throw err;
  }
}

/**
 * Create SVG watermark
 */
function createWatermarkSvg(text, width, height, position, fontSize, opacity, color) {
  const padding = 20;
  let x, y, textAnchor = 'start';

  // Calculate position
  switch (position) {
    case 'top-left':
      x = padding;
      y = padding + fontSize;
      break;
    case 'top-right':
      x = width - padding;
      y = padding + fontSize;
      textAnchor = 'end';
      break;
    case 'bottom-left':
      x = padding;
      y = height - padding;
      break;
    case 'center':
      x = width / 2;
      y = height / 2;
      textAnchor = 'middle';
      break;
    case 'bottom-right':
    default:
      x = width - padding;
      y = height - padding;
      textAnchor = 'end';
  }

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .watermark { font-family: Arial, sans-serif; font-weight: bold; font-size: ${fontSize}px; fill: ${color}; opacity: ${opacity}; }
        </style>
      </defs>
      <text x="${x}" y="${y}" text-anchor="${textAnchor}" class="watermark">${text}</text>
    </svg>
  `;

  return svg;
}

module.exports = { addWatermark };
