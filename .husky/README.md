# Husky Git Hooks

This directory contains Git hooks managed by Husky to ensure code quality before commits and pushes.

## 🎣 Available Hooks

### 1. Pre-Commit Hook (`pre-commit`)

**Runs:** Before every commit

**What it does:**
- Runs `lint-staged` on staged files
- Automatically fixes ESLint errors where possible
- Only checks files that are being committed

**Files checked:**
- `*.js`, `*.jsx` - Linted with ESLint and auto-fixed
- `*.json`, `*.md`, `*.css` - Formatted and staged

**Example output:**
```bash
✔ Preparing lint-staged...
✔ Running tasks for staged files...
✔ Applying modifications from tasks...
✔ Cleaning up temporary files...
```

---

### 2. Commit Message Hook (`commit-msg`)

**Runs:** After you write a commit message, before the commit is created

**What it does:**
- Validates commit message format
- Enforces conventional commit standards
- Provides helpful error messages if format is wrong

**Required format:**
```
type(scope): description

Examples:
  feat(auth): add login functionality
  fix(api): resolve timeout issue
  docs: update README
```

**Valid types:**
- `feat` - A new feature
- `fix` - A bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks
- `perf` - Performance improvements
- `ci` - CI/CD changes
- `build` - Build system changes
- `revert` - Revert a previous commit

**Example error:**
```bash
❌ Invalid commit message format!

Commit message must follow the format: type(scope): description

Valid types:
  feat:     A new feature
  fix:      A bug fix
  ...
```

---

### 3. Pre-Push Hook (`pre-push`)

**Runs:** Before pushing to remote repository

**What it does:**
- Runs full ESLint check on all files
- Builds the entire application
- Ensures no broken code is pushed

**Checks performed:**
1. 📝 Code style check (ESLint)
2. 🏗️ Build verification (Next.js build)

**Example output:**
```bash
🔍 Running pre-push checks...
📝 Checking code style...
✅ Linting passed
🏗️ Building application...
✅ Build successful
✅ All pre-push checks passed!
```

---

## 🚀 How It Works

### Installation

Husky is automatically set up when you run:
```bash
npm install
```

The `prepare` script in `package.json` initializes Husky.

### Lint-Staged Configuration

Located in `package.json`:
```json
"lint-staged": {
  "*.{js,jsx}": [
    "eslint --fix",
    "git add"
  ],
  "*.{json,md,css}": [
    "git add"
  ]
}
```

---

## 📝 Usage Examples

### Normal Commit (Success)
```bash
git add .
git commit -m "feat(services): add new service card"
# ✅ Pre-commit hook runs
# ✅ Commit message validated
# ✅ Commit created
```

### Invalid Commit Message (Failure)
```bash
git commit -m "added new feature"
# ❌ Invalid commit message format!
# Commit is rejected
```

### Pre-Push Check (Success)
```bash
git push origin main
# 🔍 Running pre-push checks...
# 📝 Checking code style...
# 🏗️ Building application...
# ✅ All checks passed!
# Push proceeds
```

### Pre-Push Check (Failure)
```bash
git push origin main
# 🔍 Running pre-push checks...
# 📝 Checking code style...
# ❌ Linting failed
# Push is blocked
```

---

## 🛠️ Customization

### Modify Pre-Commit Hook

Edit `.husky/pre-commit`:
```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# Add custom checks
npx lint-staged
# npm test  # Uncomment to run tests
```

### Modify Lint-Staged Rules

Edit `package.json`:
```json
"lint-staged": {
  "*.{js,jsx}": [
    "eslint --fix",
    "prettier --write",  // Add Prettier
    "git add"
  ]
}
```

### Disable Specific Hook Temporarily

```bash
# Skip pre-commit hook (use sparingly!)
git commit -m "feat: urgent fix" --no-verify

# Skip pre-push hook
git push --no-verify
```

---

## 🐛 Troubleshooting

### Hook Not Running

**Problem:** Git hooks don't execute

**Solutions:**
1. Ensure hooks are executable:
   ```bash
   chmod +x .husky/pre-commit .husky/commit-msg .husky/pre-push
   ```

2. Reinstall Husky:
   ```bash
   npm run prepare
   ```

3. Check Git hooks are enabled:
   ```bash
   git config core.hooksPath
   # Should output: .husky
   ```

### Lint-Staged Fails

**Problem:** Lint-staged errors out

**Solutions:**
1. Check ESLint is installed:
   ```bash
   npm list eslint
   ```

2. Run lint manually to see errors:
   ```bash
   npm run lint
   ```

3. Fix errors and try again

### Pre-Push Takes Too Long

**Problem:** Pre-push hook is slow

**Solutions:**
1. Remove build check from pre-push (edit `.husky/pre-push`)
2. Use `--no-verify` for urgent pushes
3. Rely on CI/CD for build checks

### Commit Message Validation Too Strict

**Problem:** Valid messages are rejected

**Solutions:**
1. Edit `.husky/commit-msg` regex pattern
2. Temporarily disable with `--no-verify`
3. Follow the conventional commit format

---

## 🔧 Advanced Configuration

### Add Tests to Pre-Commit

```bash
# .husky/pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
npm test  # Add this line
```

### Add Type Checking

```bash
# .husky/pre-push
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npm run lint
npx tsc --noEmit  # Add type checking
npm run build
```

### Custom Commit Message Rules

Edit `.husky/commit-msg` to customize the regex pattern:
```bash
# Allow emoji commits
if ! echo "$commit_msg" | grep -qE "^(✨|🐛|📝|♻️|⚡|✅|🔧)"; then
  # validation logic
fi
```

---

## 📊 Benefits

✅ **Catch errors early** - Before they reach the repository  
✅ **Consistent code quality** - Automated formatting and linting  
✅ **Standardized commits** - Conventional commit messages  
✅ **Prevent broken builds** - Build verification before push  
✅ **Faster CI/CD** - Fewer failed builds in CI  
✅ **Better git history** - Clean, descriptive commit messages

---

## 🔗 Related Files

- `package.json` - Contains lint-staged configuration
- `.github/workflows/` - GitHub Actions workflows
- `eslint.config.mjs` - ESLint configuration

---

## 📚 Resources

- [Husky Documentation](https://typicode.github.io/husky/)
- [Lint-Staged Documentation](https://github.com/okonet/lint-staged)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**Last Updated:** January 1, 2026

