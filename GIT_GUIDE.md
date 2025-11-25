# Git Commit Guide for Sportify

## 📝 What to Commit

### Include:
- ✅ All source code in `src/` directory
- ✅ `App.tsx` (main entry point)
- ✅ `package.json` and `package-lock.json`
- ✅ `tsconfig.json`
- ✅ Configuration files (metro.config.js, babel.config.js, jest.config.js)
- ✅ README.md and GUIDE.md
- ✅ android/app/build.gradle (if modified)
- ✅ index.js

### Exclude (.gitignore should handle):
- ❌ `node_modules/`
- ❌ `android/build/`, `android/app/build/`
- ❌ `ios/build/`, `ios/Pods/`
- ❌ `.gradle/`
- ❌ `*.log`
- ❌ `.env` files with secrets

## 🔄 Recommended Commit Workflow

### Initial Commit
```bash
git add .
git commit -m "Initial commit: Sportify - Sports Information App

- Setup React Native CLI project with TypeScript
- Configured project structure
"
```

### Feature Commits

```bash
# After setting up Redux store
git add src/store src/types
git commit -m "feat: Setup Redux Toolkit with auth, sports, and favourites slices

- Created authSlice for user authentication
- Created sportsSlice for sports data management  
- Created favouriteSlice for favourites management
- Configured Redux Persist for data persistence
"

# After creating API client
git add src/api
git commit -m "feat: Add API client for TheSportsDB and auth

- Implemented getSports, getLeagues, searchTeam endpoints
- Added DummyJSON auth integration
- Configured axios client with timeout
"

# After creating components
git add src/components
git commit -m "feat: Create reusable UI components

- Card component for sport/team items
- Button component with variants
- Input component with validation display
- Loading and EmptyState components
- Theme configuration with colors and typography
"

# After creating screens
git add src/screens src/navigation
git commit -m "feat: Implement all app screens and navigation

- LoginScreen with Formik validation
- RegisterScreen with password confirmation
- HomeScreen with sports list and pull-to-refresh
- DetailsScreen with favourite functionality
- FavouritesScreen with persisted items
- ProfileScreen with user info and stats
- Setup Stack + Bottom Tab navigation
"

# After updating App.tsx
git add App.tsx
git commit -m "feat: Integrate Redux Provider and navigation

- Wrapped app with Redux Provider
- Added PersistGate for rehydration
- Integrated RootNavigator
"

# After documentation
git add README.md GUIDE.md
git commit -m "docs: Add comprehensive README and usage guide

- Project overview and features
- Installation instructions
- API documentation
- Project structure
- Demo video guide
"
```

### Final Commit
```bash
git add .
git commit -m "chore: Final polish and cleanup

- Updated README with complete feature list
- Added GUIDE.md for quick start
- Verified all features working
- Ready for submission
"
```

## 📤 Pushing to GitHub

```bash
# If not already initialized
git init
git branch -M main

# Add remote (replace with your repo URL)
git remote add origin https://github.com/gimhanijayamanna/react_native_app.git

# Push
git push -u origin main
```

## 🏷️ Recommended Tags

```bash
# Tag the submission version
git tag -a v1.0.0 -m "Assignment submission version"
git push origin v1.0.0
```

## 📋 Pre-Commit Checklist

Before committing:
- [ ] All code compiles without errors
- [ ] App runs successfully on Android emulator
- [ ] All features tested:
  - [ ] Login works
  - [ ] Register works
  - [ ] Sports list loads
  - [ ] Details screen opens
  - [ ] Favourites persist
  - [ ] Profile shows user data
  - [ ] Logout works
- [ ] No console errors
- [ ] README is up to date
- [ ] No sensitive data (API keys, tokens) in code
- [ ] TypeScript types are correct
- [ ] No unnecessary files included

## 📝 Commit Message Format

Use conventional commits:

```
<type>: <subject>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat: Add pull-to-refresh on home screen
fix: Resolve favourite persistence issue
docs: Update README with demo credentials
refactor: Extract theme configuration
chore: Update dependencies
```

## 🔍 Verify Before Push

```bash
# Check status
git status

# View changes
git diff

# View commit history
git log --oneline

# Check remote
git remote -v
```

## 🚀 Quick Commands

```bash
# Stage all changes
git add .

# Commit with message
git commit -m "your message"

# Push to remote
git push origin main

# View uncommitted changes
git status

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View commit history
git log --oneline --graph
```

---

**Remember**: Commit early, commit often! Small, focused commits are better than large, monolithic ones.
