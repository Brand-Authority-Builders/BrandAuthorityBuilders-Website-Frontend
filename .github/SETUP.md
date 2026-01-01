# GitHub Actions Setup Guide

This guide will help you set up and configure the GitHub Actions workflows for this repository.

## 📋 What's Included

This repository now includes:

### Workflows
1. **PR Checks** (`pr-checks.yml`) - Runs on every pull request
2. **Continuous Integration** (`ci.yml`) - Runs on pushes and PRs

### Automation
3. **Dependabot** (`dependabot.yml`) - Automated dependency updates

### Templates
4. **Pull Request Template** - Standardized PR descriptions
5. **Issue Templates** - Bug reports and feature requests
6. **Code Owners** - Automatic reviewer assignment

---

## 🚀 Quick Start

### Step 1: Update CODEOWNERS

Edit `.github/CODEOWNERS` and replace `@YOUR_GITHUB_USERNAME` with your actual GitHub username:

```bash
# Replace all instances
sed -i '' 's/@YOUR_GITHUB_USERNAME/@your-actual-username/g' .github/CODEOWNERS
```

Or manually edit the file and replace `@YOUR_GITHUB_USERNAME` with your username.

### Step 2: Push to GitHub

```bash
git add .github/
git commit -m "ci: Add GitHub Actions workflows and templates"
git push origin main
```

### Step 3: Enable Actions

1. Go to your repository on GitHub
2. Click on the "Actions" tab
3. If prompted, click "I understand my workflows, go ahead and enable them"

### Step 4: Configure Branch Protection (Recommended)

1. Go to Settings → Branches
2. Add a branch protection rule for `main`:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass before merging
   - Select these status checks:
     - `Lint Code`
     - `Build Application`
     - `Dependency Check`
   - ✅ Require branches to be up to date before merging

---

## 🔧 Configuration

### Customizing Workflows

#### Change Node.js Version

Edit both workflow files and update the Node version:

```yaml
# In ci.yml
env:
  NODE_VERSION: '20'  # Change this

# In pr-checks.yml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'  # Change this
```

#### Add Environment Variables

If your build requires environment variables:

```yaml
- name: Build application
  run: npm run build
  env:
    NEXT_PUBLIC_API_URL: ${{ secrets.API_URL }}
    NODE_ENV: production
```

Then add the secrets in GitHub:
1. Go to Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Add your secrets

#### Adjust Security Audit Level

In `pr-checks.yml`, change the audit level:

```yaml
- name: Run npm audit
  run: npm audit --audit-level=high  # Options: low, moderate, high, critical
```

### Customizing Dependabot

Edit `.github/dependabot.yml`:

```yaml
# Change update frequency
schedule:
  interval: "daily"  # Options: daily, weekly, monthly

# Change timezone
timezone: "America/Los_Angeles"

# Add reviewers
reviewers:
  - "your-username"
  - "team-member"
```

---

## 📊 Understanding the Checks

### Required Checks ✅
These must pass for a PR to be merged:

| Check | What it does | Failure Impact |
|-------|-------------|----------------|
| **Lint** | Checks code style with ESLint | Blocks merge |
| **Build** | Builds the Next.js app | Blocks merge |
| **Dependency Check** | Verifies package-lock.json | Blocks merge |

### Optional Checks ⚠️
These provide warnings but don't block merging:

| Check | What it does | Failure Impact |
|-------|-------------|----------------|
| **Type Check** | Checks TypeScript types | Warning only |
| **Security Audit** | Scans for vulnerabilities | Warning only |
| **Code Quality** | Checks for console.logs, large files | Warning only |
| **Bundle Analysis** | Analyzes bundle size | Informational |

---

## 🐛 Troubleshooting

### Workflow Not Running

**Problem:** Workflows don't run on PRs

**Solutions:**
1. Check that Actions are enabled in repository settings
2. Verify the workflow files are in `.github/workflows/`
3. Check that the branch names match in the workflow triggers
4. Look for syntax errors in the YAML files

### Build Failing

**Problem:** Build step fails in CI

**Solutions:**
1. Run `npm run build` locally to reproduce
2. Check for missing environment variables
3. Verify all dependencies are in `package.json`
4. Check Node.js version compatibility

### Lint Failing

**Problem:** ESLint checks fail

**Solutions:**
1. Run `npm run lint` locally
2. Fix the reported errors
3. If needed, update ESLint configuration
4. Consider adding `.eslintignore` for generated files

### Permission Errors

**Problem:** "Resource not accessible by integration"

**Solutions:**
1. Check repository permissions
2. Verify GITHUB_TOKEN has necessary permissions
3. Update workflow permissions:

```yaml
permissions:
  contents: read
  pull-requests: write
```

---

## 🎯 Best Practices

### Before Creating a PR

1. **Run checks locally:**
   ```bash
   npm run lint
   npm run build
   npm audit
   ```

2. **Keep commits clean:**
   - Use conventional commit messages
   - Squash work-in-progress commits

3. **Update documentation:**
   - Update README if needed
   - Add comments to complex code

### During Code Review

1. **Respond to feedback promptly**
2. **Keep PRs focused and small**
3. **Ensure all checks pass**
4. **Update the PR description if scope changes**

### After Merging

1. **Delete the feature branch**
2. **Monitor the main branch build**
3. **Verify deployment (if applicable)**

---

## 📈 Monitoring

### View Workflow Runs

1. Go to the "Actions" tab in your repository
2. Click on a workflow to see its runs
3. Click on a specific run to see details
4. Click on a job to see logs

### Status Badges

Add these to your README.md:

```markdown
![PR Checks](https://github.com/USERNAME/REPO/actions/workflows/pr-checks.yml/badge.svg)
![CI](https://github.com/USERNAME/REPO/actions/workflows/ci.yml/badge.svg)
```

Replace `USERNAME` and `REPO` with your values.

---

## 🔒 Security

### Secrets Management

Never commit secrets to the repository. Use GitHub Secrets:

1. Go to Settings → Secrets and variables → Actions
2. Add secrets with descriptive names
3. Reference them in workflows:

```yaml
env:
  API_KEY: ${{ secrets.API_KEY }}
```

### Dependabot Alerts

1. Enable Dependabot alerts in Settings → Security
2. Review alerts regularly
3. Update dependencies promptly

---

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)
- [Next.js CI/CD Guide](https://nextjs.org/docs/deployment)
- [ESLint Documentation](https://eslint.org/docs/latest/)

---

## 🆘 Getting Help

If you encounter issues:

1. Check the workflow logs in the Actions tab
2. Review this documentation
3. Check GitHub Actions status page
4. Create an issue in this repository

---

## 📝 Changelog

### Version 1.0.0 (Initial Setup)

- ✅ Added PR checks workflow
- ✅ Added CI workflow
- ✅ Configured Dependabot
- ✅ Added PR template
- ✅ Added issue templates
- ✅ Added CODEOWNERS file
- ✅ Created documentation

---

**Last Updated:** January 1, 2026

