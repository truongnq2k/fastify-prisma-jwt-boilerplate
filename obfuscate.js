const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');
const obfuscateConfig = require('./obfuscate.config.js');

// Directories to process
const directoriesToObfuscate = [
  'dist/controllers',
  'dist/jobs',
  'dist/middleware',
  'dist/services',
  'dist/utils',
  'dist/routes'
];

// Files to skip (keep readable)
const filesToSkip = [
  // 'server.js', // Main server file
  'prisma/client' // Prisma client
];

function shouldSkipFile(filePath) {
  return filesToSkip.some(skipPath => filePath.includes(skipPath)) ||
         filePath.includes('node_modules') ||
         filePath.endsWith('.map');
}

function getAllFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      getAllFiles(fullPath, files);
    } else if (entry.isFile() && fullPath.endsWith('.js')) {
      if (!shouldSkipFile(fullPath)) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

console.log('🔒 Starting code obfuscation...');

let processedFiles = 0;
let totalFiles = 0;

// Process each directory
directoriesToObfuscate.forEach(dir => {
  if (fs.existsSync(dir)) {
    const files = getAllFiles(dir);
    totalFiles += files.length;

    files.forEach(filePath => {
      try {
        console.log(`📝 Obfuscating: ${filePath}`);

        // Read the original file
        const originalCode = fs.readFileSync(filePath, 'utf8');

        // Obfuscate the code
        const obfuscatedCode = JavaScriptObfuscator.obfuscate(originalCode, {
          ...obfuscateConfig,
          // Special handling for different file types
          renameGlobals: false, // Don't rename globals to avoid breaking imports
          reservedNames: ['require', 'exports', 'module', 'console', 'process', 'Buffer', 'global']
        }).getObfuscatedCode();

        // Write the obfuscated code back
        fs.writeFileSync(filePath, obfuscatedCode, 'utf8');
        processedFiles++;

      } catch (error) {
        console.error(`❌ Failed to obfuscate ${filePath}:`, error.message);
      }
    });
  }
});

// Also obfuscate any standalone .js files in dist root
if (fs.existsSync('dist')) {
  const rootFiles = fs.readdirSync('dist').filter(file =>
    file.endsWith('.js') && !shouldSkipFile(path.join('dist', file))
  );

  rootFiles.forEach(file => {
    const filePath = path.join('dist', file);
    try {
      console.log(`📝 Obfuscating: ${filePath}`);

      const originalCode = fs.readFileSync(filePath, 'utf8');
      const obfuscatedCode = JavaScriptObfuscator.obfuscate(originalCode, {
        ...obfuscateConfig,
        renameGlobals: false,
        reservedNames: ['require', 'exports', 'module', 'console', 'process', 'Buffer', 'global']
      }).getObfuscatedCode();

      fs.writeFileSync(filePath, obfuscatedCode, 'utf8');
      processedFiles++;
      totalFiles++;

    } catch (error) {
      console.error(`❌ Failed to obfuscate ${filePath}:`, error.message);
    }
  });
}

console.log(`✅ Obfuscation complete!`);
console.log(`📊 Processed ${processedFiles}/${totalFiles} files`);
console.log(`🔐 Your code is now protected and much harder to reverse-engineer`);

// Create a build info file
const buildInfo = {
  timestamp: new Date().toISOString(),
  obfuscated: true,
  filesProcessed: processedFiles,
  totalFiles: totalFiles,
  protection: {
    controlFlowFlattening: true,
    stringArrayEncoding: true,
    deadCodeInjection: true,
    debugProtection: true,
    selfDefending: true
  }
};

fs.writeFileSync(
  path.join('dist', 'build-info.json'),
  JSON.stringify(buildInfo, null, 2),
  'utf8'
);

console.log(`📋 Build info saved to dist/build-info.json`);