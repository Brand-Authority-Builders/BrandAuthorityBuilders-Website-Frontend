# GitHub Actions Workflows

This directory contains GitHub Actions workflows for automated CI/CD checks.

## Workflows

### 1. PR Checks (`pr-checks.yml`)

Runs comprehensive checks on every pull request to ensure code quality and prevent issues from being merged.

**Triggers:**
- Pull requests to `main` or `develop` branches
- On PR open, synchronize, or reopen events

**Jobs:**

#### Lint
- Runs ESLint to check code style and catch potential errors
- **Status:** Required (PR will fail if this fails)

#### Build
- Builds the Next.js application
- Verifies that the build completes successfully
- Checks that `.next` directory is created
- **Status:** Required (PR will fail if this fails)

#### Type Check
- Checks for TypeScript errors (if TypeScript is configured)
- **Status:** Optional (continues even if it fails)

#### Security Audit
- Runs `npm audit` to check for known vulnerabilities
- Checks for moderate or higher severity issues
- **Status:** Warning (continues even if issues found)

#### Code Quality
- Checks for `console.log` statements in production code
- Identifies large files that might impact performance
- **Status:** Warning (informational only)

#### Dependency Check
- Checks for outdated dependencies
- Verifies `package-lock.json` is up to date
- **Status:** Required (PR will fail if package-lock is out of sync)

#### Summary
- Aggregates results from all checks
- Provides a summary in the PR
- Fails the workflow if any required checks fail

---

### 2. Continuous Integration (`ci.yml`)

More comprehensive CI pipeline that runs on both pushes and pull requests.

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

**Jobs:**

#### Install
- Installs dependencies
- Caches `node_modules` for faster subsequent runs

#### Lint
- Runs ESLint with cached dependencies
- **Status:** Required

#### Build
- Builds the application with cached dependencies
- Verifies successful compilation
- **Status:** Required

#### Test
- Runs test suite (if configured)
- Automatically skips if no test script exists
- **Status:** Required (if tests exist)

#### Analyze
- Analyzes bundle size (PR only)
- Rebuilds the app to analyze bundle sizes
- Reports on JavaScript bundle sizes
- Helps identify bundle bloat
- **Status:** Informational

#### Security
- Comprehensive security scan
- Reports vulnerabilities in dependencies
- **Status:** Warning

#### All Checks Passed
- Final verification step
- Ensures all required checks passed
- **Status:** Required

---

## Configuration

### Node Version
Both workflows use Node.js version 20. Update the `NODE_VERSION` environment variable if needed.

### Required Checks
The following checks must pass for a PR to be merged:
- ✅ Lint
- ✅ Build
- ✅ Dependency Check (package-lock.json sync)
- ✅ Tests (if configured)

### Optional Checks
The following checks provide warnings but don't block merging:
- ⚠️ Type Check
- ⚠️ Security Audit
- ⚠️ Code Quality
- ⚠️ Bundle Size Analysis

---

## Local Development

Before pushing your code, you can run these checks locally:

```bash
# Lint your code
npm run lint

# Build the application
npm run build

# Check for security vulnerabilities
npm audit

# Verify package-lock.json is up to date
npm ci
```

---

## Customization

### Adding Tests
To enable test checks, add a test script to `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

### Adjusting Security Levels
To change the security audit severity level, modify the `--audit-level` flag:

```yaml
npm audit --audit-level=high  # Only fail on high/critical
npm audit --audit-level=moderate  # Fail on moderate and above
```

### Adding More Checks
You can add additional jobs to either workflow:
- Accessibility testing
- Visual regression testing
- Performance testing
- E2E testing

---

## Troubleshooting

### Build Fails
- Check that all dependencies are installed: `npm ci`
- Verify environment variables are set correctly
- Check for syntax errors in your code

### Lint Fails
- Run `npm run lint` locally to see errors
- Fix errors or add ESLint exceptions if needed

### Dependency Check Fails
- Run `npm install` locally
- Commit the updated `package-lock.json`

### Security Audit Fails
- Review the vulnerabilities: `npm audit`
- Update vulnerable packages: `npm audit fix`
- For breaking changes, update manually

---

## Best Practices

1. **Always run checks locally** before pushing
2. **Keep dependencies up to date** regularly
3. **Fix linting errors** immediately
4. **Review security warnings** even if they don't block PRs
5. **Monitor bundle sizes** to prevent performance issues
6. **Write tests** for critical functionality

---

## Status Badges

Add these badges to your main README.md:

```markdown
![PR Checks](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/pr-checks.yml/badge.svg)
![CI](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml/badge.svg)
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub username and repository name.

