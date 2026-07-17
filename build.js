const fs = require('fs');
const path = require('path');

console.log('Building application...');

const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

const filesToCopy = ['index.js', 'sum.js', 'package.json'];
filesToCopy.forEach((file) => {
  fs.copyFileSync(path.join(__dirname, file), path.join(distDir, file));
});

const version = process.env.APP_VERSION || 'devSnapshot';
fs.writeFileSync(path.join(distDir, 'version.txt'), version);

console.log(`Build complete. Version: ${version}`);