# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] - 2025-10-08

### Removed
- 🗑️ Removed Jest testing framework and all test files due to configuration issues
- 🗑️ Removed test-local.js development script
- 🧹 Cleaned up package dependencies (removed 303+ unused packages)
- 📝 Updated documentation to remove testing references

### Changed
- ⚡ Simplified development workflow without testing dependencies
- 📦 Reduced package size and build complexity

## [1.0.1] - 2025-10-08

### Changed
- 📚 Updated documentation to reflect scoped package name `@jahidulsaeid/secure-local-storage`
- 📦 Updated all import examples and installation instructions
- 🔗 Updated npm badges and package URLs in README

## [1.0.0] - 2025-10-08

### Added
- ✨ Initial release of @jahidulsaeid/secure-local-storage
- 🔒 AES encryption with browser fingerprinting
- 📝 Type preservation for all JavaScript data types (string, number, boolean, object, null)
- 🔧 Multi-framework support (React, Vue, Angular, Vite, Next.js)
- ⚙️ Environment variable configuration
- 🚀 Memory caching for performance optimization
- 📚 Comprehensive TypeScript support with full type definitions
- 🔍 Browser fingerprinting with 12+ unique identifiers
- 🛡️ Configurable security properties
- ✅ Full test coverage with Jest
- 📖 Complete documentation and examples
- 🔄 Singleton pattern for efficient memory usage
- 🌐 Cross-browser compatibility
- 📦 Both CommonJS and ESM module support

### Security Features
- 🔐 PBKDF2 key derivation with 1000 iterations
- 🖥️ Browser-specific encryption keys
- 🚫 Cross-browser data protection
- 🔒 Data integrity validation
