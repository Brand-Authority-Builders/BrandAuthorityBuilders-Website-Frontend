# GitHub Actions Quick Reference

## 🚀 Quick Commands

```bash
# Run checks locally before pushing
npm run lint          # Check code style
npm run build         # Build the app
npm audit             # Check for vulnerabilities
npm ci                # Clean install (verifies package-lock.json)

# Git hooks (Husky)
npx lint-staged       # Test pre-commit hook
npm run prepare       # Reinstall Husky hooks

# Update CODEOWNERS file
sed -i '' 's/@YOUR_GITHUB_USERNAME/@your-username/g' .github/CODEOWNERS

# Commit with proper format (required by commit-msg hook)
git commit -m "feat(scope): description"
git commit -m "fix(api): resolve issue"

# Skip hooks (use sparingly!)
git commit --no-verify
git push --no-verify

# Commit and push workflows
git add .github/
git commit -m "ci: Add GitHub Actions workflows"
git push origin main
```

---

## 📋 Workflow Status

### PR Checks (`pr-checks.yml`)
- **Triggers:** Pull requests to main/develop
- **Required:** Lint, Build, Dependency Check
- **Optional:** Type Check, Security Audit, Code Quality

### CI (`ci.yml`)
- **Triggers:** Push to main/develop + PRs
- **Jobs:** Install → Lint → Build → Test → Analyze → Security

---

## ✅ Pre-PR Checklist

- [ ] Run `npm run lint` - passes
- [ ] Run `npm run build` - succeeds
- [ ] Run `npm audit` - no critical issues
- [ ] Commit messages follow convention
- [ ] Branch is up to date with main
- [ ] PR template filled out

---

## 🔧 Common Fixes

### Lint Errors
```bash
npm run lint              # See errors
# Fix errors manually or use auto-fix if available
```

### Build Errors
```bash
npm run build             # See build errors
# Check for missing dependencies or syntax errors
```

### Outdated package-lock.json
```bash
npm install               # Update package-lock.json
git add package-lock.json
git commit -m "chore: Update package-lock.json"
```

### Security Vulnerabilities
```bash
npm audit                 # See vulnerabilities
npm audit fix             # Auto-fix if possible
npm audit fix --force     # Force fix (may break things)
```

---

## 📊 Workflow Files

| File | Purpose |
|------|---------|
| `pr-checks.yml` | Validates PRs |
| `ci.yml` | Full CI pipeline |
| `dependabot.yml` | Auto-updates |

---

## 🏷️ Commit Conventions

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
ci: Update CI/CD
perf: Performance improvement
```

---

## 🔗 Quick Links

- [Setup Guide](.github/SETUP.md)
- [Workflow Docs](.github/workflows/README.md)
- [Full Summary](../GITHUB_ACTIONS_SUMMARY.md)

---

## 🆘 Emergency Fixes

### Skip CI (use sparingly!)
```bash
git commit -m "fix: urgent fix [skip ci]"
```

### Re-run Failed Workflow
1. Go to Actions tab
2. Click failed workflow
3. Click "Re-run jobs"

### Disable a Workflow Temporarily
1. Go to Actions tab
2. Click workflow name
3. Click "..." → Disable workflow

---

## 📞 Getting Help

1. Check workflow logs in Actions tab
2. Review [SETUP.md](.github/SETUP.md)
3. Create issue using bug template
4. Check GitHub Actions status page

---

**Last Updated:** January 1, 2026

