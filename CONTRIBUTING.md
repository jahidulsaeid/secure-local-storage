# Contributing to Secure Local Storage

Thank you for your interest in contributing to Secure Local Storage! We welcome contributions from the community and are pleased to have you join us.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Development Workflow](#development-workflow)
- [Testing](#testing)
- [Code Style](#code-style)
- [Submitting Changes](#submitting-changes)
- [Release Process](#release-process)
- [Getting Help](#getting-help)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please be respectful and constructive in all interactions.

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- **Node.js** (version 16.0 or higher)
- **npm** (version 8.0 or higher) or **yarn** (version 1.22 or higher)
- **Git**

### Fork and Clone

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/secure-local-storage.git
   cd secure-local-storage
   ```
3. **Add the original repository** as upstream:
   ```bash
   git remote add upstream https://github.com/jahidulsaeid/secure-local-storage.git
   ```

## 🛠️ Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Verify Installation

Run the following commands to ensure everything is set up correctly:

```bash
# Check TypeScript compilation
npm run typecheck

# Run linting
npm run lint

# Build the project
npm run build

# Run tests
npm test
```

### 3. Development Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build the production bundle |
| `npm run build:watch` | Build in watch mode for development |
| `npm run dev` | Start development mode with watch |
| `npm test` | Run the test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Check code style with ESLint |
| `npm run lint:fix` | Fix linting issues automatically |
| `npm run typecheck` | Check TypeScript types |
| `npm run clean` | Clean build artifacts |

## 🔄 Development Workflow

### 1. Create a Feature Branch

Always create a new branch for your changes:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
# or  
git checkout -b docs/your-documentation-update
```

### 2. Make Your Changes

- Write clean, readable code
- Follow the existing code style
- Add tests for new functionality
- Update documentation as needed

### 3. Local Development and Testing

#### Running in Development Mode

```bash
# Start development with file watching
npm run dev
```

#### Testing Your Changes

```bash
# Run all tests
npm test

# Run tests in watch mode during development
npm run test:watch

# Run specific test file
npx jest src/__tests__/your-test-file.test.ts

# Run tests with coverage
npm run test:coverage
```

#### Manual Testing

Create a simple HTML file to test your changes:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Secure Local Storage Test</title>
</head>
<body>
    <h1>Testing Secure Local Storage</h1>
    <script type="module">
        import secureLocalStorage from './dist/index.esm.js';
        
        // Test your changes here
        secureLocalStorage.setItem('test', { message: 'Hello World!' });
        console.log(secureLocalStorage.getItem('test'));
    </script>
</body>
</html>
```

#### Testing with Different Frameworks

##### React Testing
```bash
# Create a test React app
npx create-react-app test-app
cd test-app

# Install your local package
npm install ../path/to/secure-local-storage

# Test the integration
```

##### Vite Testing
```bash
# Create a test Vite app
npm create vite@latest test-vite-app --template vanilla-ts
cd test-vite-app

# Install your local package
npm install ../path/to/secure-local-storage

# Test the integration
```

### 4. Code Quality Checks

Before committing, ensure your code passes all quality checks:

```bash
# Check TypeScript types
npm run typecheck

# Check and fix linting issues
npm run lint:fix

# Run all tests
npm test

# Build to ensure no build errors
npm run build
```

## 🧪 Testing

### Writing Tests

- **Unit Tests**: Test individual functions and classes
- **Integration Tests**: Test component interactions
- **Browser Tests**: Test browser-specific functionality

### Test Structure

```typescript
// Example test structure
describe('FeatureName', () => {
  beforeEach(() => {
    // Setup code
  });

  afterEach(() => {
    // Cleanup code
  });

  describe('methodName', () => {
    it('should do something specific', () => {
      // Test implementation
      expect(actual).toBe(expected);
    });

    it('should handle edge cases', () => {
      // Edge case testing
    });
  });
});
```

### Running Specific Tests

```bash
# Run tests for a specific file
npx jest encryption.test.ts

# Run tests matching a pattern
npx jest --testNamePattern="encryption"

# Run tests with verbose output
npx jest --verbose

# Debug tests
npx jest --inspect-brk
```

### Coverage Requirements

- Maintain **80%+ code coverage**
- All new features must include tests
- Bug fixes should include regression tests

## 🎨 Code Style

### TypeScript Guidelines

- Use **strict TypeScript** configuration
- Prefer **interfaces** over type aliases for object types
- Use **explicit return types** for public methods
- Avoid `any` types (use proper typing)

### Code Formatting

We use ESLint with TypeScript support:

```bash
# Check formatting
npm run lint

# Auto-fix formatting issues
npm run lint:fix
```

### Naming Conventions

- **Files**: `kebab-case.ts`
- **Classes**: `PascalCase`
- **Methods/Variables**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Interfaces**: `PascalCase` (prefix with `I` if needed)
- **Types**: `PascalCase`

### Documentation

- Add **JSDoc comments** for public APIs
- Update **README.md** for user-facing changes
- Add **inline comments** for complex logic
- Update **CHANGELOG.md** for notable changes

## 📤 Submitting Changes

### 1. Commit Guidelines

Follow conventional commit format:

```bash
# Feature
git commit -m "feat: add browser fingerprint caching"

# Bug fix
git commit -m "fix: resolve encryption key generation issue"

# Documentation
git commit -m "docs: update API documentation"

# Tests
git commit -m "test: add coverage for edge cases"

# Refactor
git commit -m "refactor: improve error handling"
```

### 2. Push and Create Pull Request

```bash
# Push your branch
git push origin feature/your-feature-name

# Create a pull request on GitHub
```

### 3. Pull Request Guidelines

#### Title and Description
- Use a clear, descriptive title
- Explain **what** you changed and **why**
- Reference any related issues

#### Checklist
- [ ] Tests pass locally
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] CHANGELOG.md updated (if applicable)
- [ ] No breaking changes (or clearly documented)

#### Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] Cross-browser testing (if applicable)

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added for new functionality
```

## 🚢 Release Process

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Release Checklist

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Run full test suite
4. Build and verify package
5. Create release tag
6. Publish to npm

## 🆘 Getting Help

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and discussions
- **Email**: [maintainer-email] for security issues

### Debugging Tips

#### Common Issues

1. **Build Failures**
   ```bash
   npm run clean
   npm install
   npm run build
   ```

2. **Test Failures**
   ```bash
   # Clear Jest cache
   npx jest --clearCache
   npm test
   ```

3. **TypeScript Errors**
   ```bash
   # Check TypeScript configuration
   npm run typecheck
   ```

4. **ESLint Issues**
   ```bash
   # Fix automatically
   npm run lint:fix
   ```

#### Getting Debug Information

```bash
# Enable debug mode in tests
DEBUG=true npm test

# Verbose npm output
npm run build --verbose

# TypeScript compiler info
npx tsc --listFiles
```

### Environment Variables for Development

Create a `.env.local` file for local development:

```bash
# .env.local
SECURE_LOCAL_STORAGE_HASH_KEY=development-key
SECURE_LOCAL_STORAGE_PREFIX=dev_
SECURE_LOCAL_STORAGE_DEBUG=true
```

## 📚 Additional Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Jest Testing Framework](https://jestjs.io/docs/getting-started)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Rollup.js Guide](https://rollupjs.org/guide/en/)
- [Semantic Versioning](https://semver.org/)

## 🏆 Recognition

Contributors will be acknowledged in:
- CHANGELOG.md
- README.md contributors section
- GitHub repository contributors list

---

Thank you for contributing to Secure Local Storage! Your efforts help make this project better for everyone. 🙏
