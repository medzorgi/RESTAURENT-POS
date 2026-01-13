const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '..', 'assets', 'icon.svg');
const pngPath = path.join(__dirname, '..', 'assets', 'icon.png');
const icoPath = path.join(__dirname, '..', 'assets', 'icon.ico');

// Simple ICO file creator for 256x256 PNG
function createIco(pngBuffer) {
    const pngSize = pngBuffer.length;
    
    // ICO header (6 bytes)
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0);      // Reserved
    header.writeUInt16LE(1, 2);      // Type: 1 = ICO
    header.writeUInt16LE(1, 4);      // Number of images
    
    // ICO directory entry (16 bytes)
    const entry = Buffer.alloc(16);
    entry.writeUInt8(0, 0);          // Width (0 = 256)
    entry.writeUInt8(0, 1);          // Height (0 = 256)
    entry.writeUInt8(0, 2);          // Color palette
    entry.writeUInt8(0, 3);          // Reserved
    entry.writeUInt16LE(1, 4);       // Color planes
    entry.writeUInt16LE(32, 6);      // Bits per pixel
    entry.writeUInt32LE(pngSize, 8); // Image size
    entry.writeUInt32LE(22, 12);     // Offset to image data (6 + 16 = 22)
    
    return Buffer.concat([header, entry, pngBuffer]);
}

async function generateIcons() {
    console.log('Generating icons...');
    
    // Read SVG
    const svgBuffer = fs.readFileSync(svgPath);
    
    // Convert SVG to PNG (256x256)
    await sharp(svgBuffer)
        .resize(256, 256)
        .png()
        .toFile(pngPath);
    console.log('Created icon.png (256x256)');
    
    // Create ICO from PNG
    const pngBuffer = fs.readFileSync(pngPath);
    const icoBuffer = createIco(pngBuffer);
    fs.writeFileSync(icoPath, icoBuffer);
    console.log('Created icon.ico');
    
    console.log('Icons generated successfully!');
}

generateIcons().catch(console.error);
