module.exports = {
  // Basic configuration for high security
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  numbersToExpressions: true,
  simplify: true,
  shuffleStringArray: true,
  splitStrings: true,
  splitStringsChunkLength: 10,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayIndexShift: true,
  stringArrayWrappersCount: 1,
  stringArrayWrappersChainedCalls: true,
  stringArrayWrappersParametersMaxCount: 2,
  stringArrayWrappersType: 'function',
  stringArrayThreshold: 0.75,
  transformObjectKeys: true,
  unicodeEscapeSequence: false,

  // Additional security options
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.4,
  debugProtection: true,
  debugProtectionInterval: 2000,
  disableConsoleOutput: false,
  identifierNamesGenerator: 'hexadecimal',
  identifierNamesGeneratorPrefix: 'a',
  identifiersPrefix: '',
  inputFileName: '',
  log: false,
  renameGlobals: false,
  reservedNames: [
    'localStorage', 'Object', 'JSON', 'console', 'window', 'document',
    'page', 'evaluate', 'entries', 'key', 'getItem', 'length', 'result'
  ],
  reservedStrings: [
    'localStorage', 'Object', 'JSON', 'entries', 'key', 'getItem', 'length', 'result',
    'Error accessing localStorage:', 'Cannot find module'
  ],
  rotateStringArray: true,
  seed: 0,
  selfDefending: true,
  sourceMap: false,
  sourceMapMode: 'separate',
  target: 'node',
  domainLock: [],
  exclude: [/\.env$/],
  optionsPreset: 'high-obfuscation',

  // Performance optimizations
  compact: true,
  simplify: true
};