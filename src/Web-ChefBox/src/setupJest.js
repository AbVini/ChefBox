// Add TextEncoder/TextDecoder polyfill for Node.js environment
global.TextEncoder = require('util').TextEncoder;
global.TextDecoder = require('util').TextDecoder; 