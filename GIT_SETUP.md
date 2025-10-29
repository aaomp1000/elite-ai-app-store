# Initial Git Setup Instructions

Since your GitHub repository is empty, you need to push all the project files to it.

## Step 1: Install Git (if not already installed)

1. Download Git from: https://git-scm.com/download/win
2. Install it with default settings
3. Restart your terminal/command prompt after installation

## Step 2: Verify Git Installation

Open a new PowerShell or Command Prompt and run:
```bash
git --version
```

If it shows a version number, you're good to go!

## Step 3: Navigate to Your Project Directory

```bash
cd E:\MYDOCS\00000-ELITE\CURSOR\ELITEAIAPPSTORE
```

## Step 4: Initialize Git Repository (if not already done)

```bash
git init
```

## Step 5: Add Remote Repository

```bash
git remote add origin https://github.com/aaomp1000/elite-ai-app-store.git
```

If you already have a remote, verify it:
```bash
git remote -v
```

If it shows a different URL, update it:
```bash
git remote set-url origin https://github.com/aaomp1000/elite-ai-app-store.git
```

## Step 6: Create .gitignore (if not exists)

Make sure you have a `.gitignore` file (already created in the project) to exclude:
- `node_modules/`
- `.env.local`
- `.next/`
- etc.

## Step 7: Stage All Files

```bash
git add .
```

## Step 8: Commit Files

```bash
git commit -m "Initial commit: Elite AI App Store - Complete Next.js application"
```

## Step 9: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub credentials. Use:
- Username: `aaomp1000`
- Password: Use a **Personal Access Token** (not your GitHub password)

### Creating a Personal Access Token:

1. Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "Elite AI App Store"
4. Select scopes: `repo` (full control of private repositories)
5. Click "Generate token"
6. Copy the token (you won't see it again!)
7. Use this token as your password when pushing

## Step 10: Verify Upload

Go to https://github.com/aaomp1000/elite-ai-app-store and verify all files are there.

## Alternative: Using GitHub Desktop

If you prefer a GUI:

1. Download GitHub Desktop: https://desktop.github.com/
2. Sign in with your GitHub account
3. File → Add Local Repository
4. Choose: `E:\MYDOCS\00000-ELITE\CURSOR\ELITEAIAPPSTORE`
5. Click "Publish repository"
6. Name: `elite-ai-app-store`
7. Click "Publish Repository"

## Troubleshooting

### If you get "fatal: not a git repository"
Run `git init` first

### If you get "remote origin already exists"
Run `git remote set-url origin https://github.com/aaomp1000/elite-ai-app-store.git`

### If push fails with authentication error
Make sure you're using a Personal Access Token, not your GitHub password

### If you want to force push (overwrites remote)
```bash
git push -u origin main --force
```
**Warning:** Only use `--force` if you're sure you want to overwrite the remote repository!
