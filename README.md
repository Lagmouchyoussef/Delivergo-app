<p align="center">
  <img src="docs/assets/delivergo-logo.png" alt="DeliverGo" width="420">
</p>

<p align="center">
  <strong>E-commerce delivery mobile app</strong><br>
  React Native (Expo) · Node.js / Express · Android and iOS
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-Expo-1E3A8A?logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-F97316?logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Platforms-Android%20%7C%20iOS-2563EB" alt="Platforms">
</p>

---

## Table of contents

1. [About](#about)
2. [User interfaces](#user-interfaces)
3. [Repository structure](#repository-structure)
4. [Prerequisites](#prerequisites)
5. [Getting started as a new member](#getting-started-as-a-new-member)
6. [Team Git workflow](#team-git-workflow)
7. [Commit conventions](#commit-conventions)
8. [Pull requests and code review](#pull-requests-and-code-review)
9. [Security rules](#security-rules)
10. [Git cheat sheet](#git-cheat-sheet)
11. [Team](#team)

---

## About

DeliverGo brings the four parties of an online order together in a single app: the shop, the delivery company, the courier and the customer. After signing in, each user sees the interface for their role, and everyone follows the same order in real time, from creation to confirmed delivery.

Built for the **Mobile Development (React Native)** course, EMSI Casablanca, 4IIR, academic year 2026-2027.

## User interfaces

| Interface | User | What they can do |
| --- | --- | --- |
| Authentication | Everyone | Sign in, create an account, reset a forgotten password |
| Customer | Buyer | Browse the catalog, place orders, track their delivery |
| Shop admin | Shop owner | Manage products, stock and orders, choose the delivery company |
| Delivery company | Company manager | Accept requests, manage couriers, assign deliveries |
| Courier | Company employee | Accept a mission, update its status, confirm the delivery |

## Repository structure

```text
Delivergo-app/
├── mobile/        React Native app (Expo)
│   ├── App.js
│   ├── assets/
│   ├── components/
│   ├── screens/   auth/  client/  shop/  company/  courier/  common/
│   ├── navigation/
│   ├── context/
│   ├── services/
│   ├── hooks/
│   ├── utils/
│   └── constants/
├── backend/       REST API (Node.js, Express)
└── docs/          Specification, mockups, reports, test report
```

## Prerequisites

Install these tools before you start:

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/) LTS version (npm is included)
- [Visual Studio Code](https://code.visualstudio.com/)
- The **Expo Go** app on your phone (Play Store or App Store)
- Optional: Android Studio for the Android emulator
- A GitHub account, added as a **collaborator** on the repository by the team lead

> No access yet? Send your GitHub username to the team lead and accept the invitation you receive by email (or at https://github.com/notifications).

## Getting started as a new member

### 1. Clone the repository

```bash
git clone https://github.com/Lagmouchyoussef/Delivergo-app.git
cd Delivergo-app
```

### 2. Set your Git identity (once)

```bash
git config --global user.name "First Last"
git config --global user.email "your-github-email@example.com"
```

Use the same email as your GitHub account, otherwise your commits will not be credited to you.

### 3. Switch to the integration branch

```bash
git checkout develop
git pull origin develop
```

### 4. Create your working branch

```bash
git checkout -b feature/<module>-<description>
```

Examples:

```bash
git checkout -b feature/client-cart
git checkout -b feature/courier-mission-status
git checkout -b fix/auth-role-redirect
```

### 5. Run the mobile app

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the camera app (iPhone). Your phone and your computer must be on the same Wi-Fi network.

### 6. Run the API

```bash
cd backend
npm install
cp .env.example .env   # then fill in the values (never commit the .env file)
npm run dev
```

## Team Git workflow

```text
main      ← stable version, presented to the supervisor
  ↑
develop   ← integration of the whole team's work
  ↑
feature/* ← one branch per task, one person per branch
```

**Rules to follow:**

- Nobody works on or pushes directly to `main` or `develop`.
- One branch = one task (one GitHub Issue). Keep it short and focused.
- Update your branch from `develop` at least once a day.
- Everything goes through a **Pull Request** into `develop`, reviewed by at least one other member.
- Only the team lead merges `develop` into `main`, before each demo.

### Daily workflow

```bash
# 1. Get the latest changes
git checkout develop
git pull origin develop

# 2. Go back to your branch and bring it up to date
git checkout feature/client-cart
git merge develop

# 3. Work, then commit
git add .
git commit -m "feat(client): add removing an item from the cart"

# 4. Push your branch to GitHub
git push -u origin feature/client-cart
```

Then open a Pull Request on GitHub: **base: `develop`** ← **compare: your branch**.

## Commit conventions

Format: `type(module): short description in the present tense`

| Type | Use | Example |
| --- | --- | --- |
| `feat` | New feature | `feat(shop): add the add-product screen` |
| `fix` | Bug fix | `fix(auth): fix the redirect after sign-in` |
| `docs` | Documentation | `docs: complete the README` |
| `style` | Formatting, no logic change | `style(client): align product cards` |
| `refactor` | Code restructuring | `refactor(api): group API calls in services/` |
| `test` | Adding or fixing tests | `test(cart): test the total calculation` |
| `chore` | Configuration, dependencies | `chore: update expo` |

Make small, regular commits: at least two per week. They count toward each member's participation grade.

## Pull requests and code review

Before opening a Pull Request, check that:

- [ ] the app starts without errors;
- [ ] your branch is up to date with `develop` and has no conflicts;
- [ ] you tested your feature on a phone or an emulator;
- [ ] no `.env` file, password or key is included;
- [ ] the description explains what changes, with a screenshot if it is visual;
- [ ] the related Issue is referenced (`Closes #12`).

The reviewer tests the branch, leaves comments, then approves. After the merge, delete the branch on GitHub.

## Security rules

- **Never** commit a `.env` file, password, API key or token.
- Secrets go in `.env` (ignored by Git). The `.env.example` file lists the variables without their values.
- If a secret was pushed by mistake, tell the team lead right away: it must be changed, not just removed from the code.

## Git cheat sheet

| Need | Command |
| --- | --- |
| See which branch I am on | `git branch` |
| See my changed files | `git status` |
| Switch branches | `git checkout branch-name` |
| Discard changes to a file | `git restore path/to/file` |
| View the history | `git log --oneline --graph` |
| Set my work aside | `git stash` then `git stash pop` |
| Fetch new branches | `git fetch origin` |

**If you get a conflict after `git merge develop`:** open the flagged files in VS Code, pick the right code between the `<<<<<<<` and `>>>>>>>` markers, then:

```bash
git add .
git commit -m "fix: resolve conflicts with develop"
```

When in doubt, ask before forcing anything. Never use `git push --force` on `develop` or `main`.

## Team

| Member | Interface | Branch | Shared responsibility |
| --- | --- | --- | --- |
| Youssef LAGMOUCH | Customer | `feature/customer-interface` | Project lead: starter project, sign-in and role-based navigation, approves merges |
| Safwan MANSRIT | Shop Owner | `feature/shop-owner-interface` | UI/UX lead: shared visuals (logos, background, icons) |
| Ali IDRISSI MAMAR | Delivery Company | `feature/delivery-company-interface` | Backend lead: shared API base, order handling |
| Hatim ENNAWAZI | Courier | `feature/courier-interface` | Maps and GPS lead |
| Amine EL BAHRAOUI | Admin | `feature/admin-interface` | Quality lead: code rules, test data, final tests, APK |

---

<p align="center">© 2026 DeliverGo. Academic project, EMSI Casablanca.</p>
