#!/usr/bin/env node

/**
 * Development testing script for Secure Local Storage
 * Run with: node scripts/test-local.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔒 Secure Local Storage - Development Testing Script\n');

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function runCommand(command, description) {
  log(`\n▶ ${description}`, 'blue');
  try {
    execSync(command, { stdio: 'inherit' });
    log(`✅ ${description} - Success`, 'green');
    return true;
  } catch (error) {
    log(`❌ ${description} - Failed`, 'red');
    return false;
  }
}

function checkFileExists(filePath, description) {
  if (fs.existsSync(filePath)) {
    log(`✅ ${description} - Found`, 'green');
    return true;
  } else {
    log(`❌ ${description} - Missing`, 'red');
    return false;
  }
}

// Main testing sequence
async function runTests() {
  let allPassed = true;

  log('Starting development environment checks...', 'yellow');

  // Check required files
  const requiredFiles = [
    ['package.json', 'Package configuration'],
    ['tsconfig.json', 'TypeScript configuration'],
    ['jest.config.js', 'Jest configuration'],
    ['.eslintrc.js', 'ESLint configuration'],
    ['rollup.config.js', 'Rollup configuration'],
    ['src/index.ts', 'Main entry point'],
    ['src/types.ts', 'Type definitions'],
    ['src/SecureLocalStorage.ts', 'Main class'],
    ['src/encryption.ts', 'Encryption module'],
    ['src/fingerprinting.ts', 'Fingerprinting module'],
    ['src/environment.ts', 'Environment module']
  ];

  log('\n📁 Checking required files:', 'yellow');
  for (const [file, description] of requiredFiles) {
    if (!checkFileExists(file, description)) {
      allPassed = false;
    }
  }

  // Run development checks
  const commands = [
    ['npm run typecheck', 'TypeScript type checking'],
    ['npm run lint', 'ESLint code quality check'],
    ['npm run build', 'Production build'],
    ['npm test', 'Test suite execution']
  ];

  log('\n🔧 Running development checks:', 'yellow');
  for (const [command, description] of commands) {
    if (!runCommand(command, description)) {
      allPassed = false;
    }
  }

  // Check build output
  log('\n📦 Checking build output:', 'yellow');
  const buildFiles = [
    ['dist/index.js', 'CommonJS build'],
    ['dist/index.esm.js', 'ES Module build'],
    ['dist/index.d.ts', 'TypeScript declarations']
  ];

  for (const [file, description] of buildFiles) {
    if (!checkFileExists(file, description)) {
      allPassed = false;
    }
  }

  // Performance check
  log('\n⚡ Performance check:', 'yellow');
  try {
    const stats = fs.statSync('dist/index.js');
    const sizeKB = Math.round(stats.size / 1024);
    if (sizeKB < 100) {
      log(`✅ Bundle size: ${sizeKB}KB (Good)`, 'green');
    } else {
      log(`⚠️  Bundle size: ${sizeKB}KB (Consider optimization)`, 'yellow');
    }
  } catch (error) {
    log('❌ Could not check bundle size', 'red');
    allPassed = false;
  }

  // Summary
  log('\n' + '='.repeat(50), 'blue');
  if (allPassed) {
    log('🎉 All checks passed! Ready for development.', 'green');
    log('\nNext steps:', 'yellow');
    log('1. Start development mode: npm run dev', 'blue');
    log('2. Run tests in watch mode: npm run test:watch', 'blue');
    log('3. Make your changes and test locally', 'blue');
    log('4. Run this script again to verify your changes', 'blue');
  } else {
    log('⚠️  Some checks failed. Please fix the issues above.', 'red');
    process.exit(1);
  }
}

// Create a simple test HTML file for manual testing
function createTestFile() {
  const testHTML = `<!DOCTYPE html>
<html>
<head>
    <title>Secure Local Storage - Local Test</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
        .test { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
        .success { background-color: #d4edda; border-color: #c3e6cb; }
        .error { background-color: #f8d7da; border-color: #f5c6cb; }
        button { padding: 10px 20px; margin: 5px; cursor: pointer; }
        pre { background: #f8f9fa; padding: 10px; border-radius: 3px; overflow-x: auto; }
    </style>
</head>
<body>
    <h1>🔒 Secure Local Storage - Local Testing</h1>
    <p>This page helps you test your local changes to the secure-local-storage package.</p>
    
    <div class="test">
        <h3>Quick Test</h3>
        <button onclick="runQuickTest()">Run Quick Test</button>
        <button onclick="clearStorage()">Clear Storage</button>
        <div id="quickTestResult"></div>
    </div>

    <div class="test">
        <h3>Manual Testing</h3>
        <input type="text" id="key" placeholder="Key" value="testKey">
        <input type="text" id="value" placeholder="Value" value='{"name":"John","age":30}'>
        <br><br>
        <button onclick="setItem()">Set Item</button>
        <button onclick="getItem()">Get Item</button>
        <button onclick="removeItem()">Remove Item</button>
        <button onclick="getAllKeys()">Get All Keys</button>
        <div id="manualTestResult"></div>
    </div>

    <script type="module">
        // Import the local build
        import secureLocalStorage from './dist/index.esm.js';
        
        window.secureLocalStorage = secureLocalStorage;
        
        window.runQuickTest = function() {
            const resultDiv = document.getElementById('quickTestResult');
            try {
                // Test different data types
                const tests = [
                    { key: 'string', value: 'Hello World' },
                    { key: 'number', value: 42 },
                    { key: 'boolean', value: true },
                    { key: 'object', value: { name: 'John', age: 30, active: true } },
                    { key: 'array', value: [1, 2, 3, 'test'] },
                    { key: 'null', value: null }
                ];
                
                let results = [];
                for (const test of tests) {
                    secureLocalStorage.setItem(test.key, test.value);
                    const retrieved = secureLocalStorage.getItem(test.key);
                    const passed = JSON.stringify(retrieved) === JSON.stringify(test.value);
                    results.push(\`\${test.key}: \${passed ? '✅' : '❌'}\`);
                }
                
                resultDiv.innerHTML = \`
                    <div class="success">
                        <h4>Test Results:</h4>
                        <pre>\${results.join('\\n')}</pre>
                        <p>Keys in storage: \${secureLocalStorage.keys().length}</p>
                        <p>Storage length: \${secureLocalStorage.length()}</p>
                    </div>
                \`;
            } catch (error) {
                resultDiv.innerHTML = \`
                    <div class="error">
                        <h4>Test Failed:</h4>
                        <pre>\${error.message}</pre>
                    </div>
                \`;
            }
        };
        
        window.setItem = function() {
            const key = document.getElementById('key').value;
            const value = document.getElementById('value').value;
            const resultDiv = document.getElementById('manualTestResult');
            
            try {
                const parsedValue = JSON.parse(value);
                secureLocalStorage.setItem(key, parsedValue);
                resultDiv.innerHTML = \`<div class="success">Set: \${key} = \${value}</div>\`;
            } catch (error) {
                // Try as string if JSON parse fails
                secureLocalStorage.setItem(key, value);
                resultDiv.innerHTML = \`<div class="success">Set: \${key} = "\${value}" (as string)</div>\`;
            }
        };
        
        window.getItem = function() {
            const key = document.getElementById('key').value;
            const resultDiv = document.getElementById('manualTestResult');
            
            const value = secureLocalStorage.getItem(key);
            resultDiv.innerHTML = \`<div class="success">Get: \${key} = <pre>\${JSON.stringify(value, null, 2)}</pre></div>\`;
        };
        
        window.removeItem = function() {
            const key = document.getElementById('key').value;
            const resultDiv = document.getElementById('manualTestResult');
            
            secureLocalStorage.removeItem(key);
            resultDiv.innerHTML = \`<div class="success">Removed: \${key}</div>\`;
        };
        
        window.getAllKeys = function() {
            const resultDiv = document.getElementById('manualTestResult');
            const keys = secureLocalStorage.keys();
            resultDiv.innerHTML = \`
                <div class="success">
                    <h4>All Keys (\${keys.length}):</h4>
                    <pre>\${JSON.stringify(keys, null, 2)}</pre>
                </div>
            \`;
        };
        
        window.clearStorage = function() {
            secureLocalStorage.clear();
            document.getElementById('quickTestResult').innerHTML = '<div class="success">Storage cleared!</div>';
            document.getElementById('manualTestResult').innerHTML = '';
        };
        
        console.log('🔒 Secure Local Storage loaded successfully!');
        console.log('Available methods:', Object.getOwnPropertyNames(secureLocalStorage));
    </script>
</body>
</html>`;

  fs.writeFileSync('test-local.html', testHTML);
  log('📄 Created test-local.html for manual testing', 'blue');
  log('💡 Open test-local.html in your browser to test the package', 'yellow');
}

// Run the script
if (require.main === module) {
  runTests().then(() => {
    createTestFile();
  });
}

module.exports = { runTests };
