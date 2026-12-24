<p align="center">
  <img src="docs/assets/delivergo-logo.png" alt="DeliverGo" width="420">
</p>

<p align="center">
  <strong>Local shopping and delivery mobile app</strong><br>
  React Native (Expo) · Firebase · Android and iOS
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-Expo-1E3A8A?logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/Backend-Firebase%20%2B%20Express-F97316?logo=firebase&logoColor=white" alt="Firebase">
  <img src="https://img.shields.io/badge/Database-Cloud%20Firestore-FFCA28?logo=firebase&logoColor=black" alt="Cloud Firestore">
  <img src="https://img.shields.io/badge/Platforms-Android%20%7C%20iOS-2563EB" alt="Platforms">
</p>

---

## Table of contents

1. [About](#about)
2. [User interfaces](#user-interfaces)
3. [Tech stack](#tech-stack)
4. [Repository structure](#repository-structure)
5. [Prerequisites](#prerequisites)
6. [Getting started as a new member](#getting-started-as-a-new-member)
7. [Team Git workflow](#team-git-workflow)
8. [Commit conventions](#commit-conventions)
9. [Pull requests and code review](#pull-requests-and-code-review)
10. [Code quality](#code-quality)
11. [Security rules](#security-rules)
12. [Git cheat sheet](#git-cheat-sheet)
13. [Team](#team)

---

## About

DeliverGo lets customers order products from local shops (bakeries, grocery stores, pharmacies…) and have them delivered. It brings everyone involved in a delivery together in one app: the customer who orders, the shop owner who prepares, the delivery company that organizes, the courier who delivers, and the admin who oversees the platform.

Everyone sees the order status in real time: accepted, being prepared, ready, on the way, delivered. The customer can even follow the courier on the map. Payment is cash on delivery.

Built for the **Mobile Development (React Native)** course, EMSI Casablanca, 4IIR, academic year 2026-2027. The app, the code and the commits are in English.

## User interfaces

At sign-in, the app reads the user's role and opens the matching interface. Each interface is built by one team member.

| Interface | User | What they can do |
| --- | --- | --- |
| Customer | Buyer | Browse shops, place orders, track the delivery on the map, rate the service |
| Shop Owner | Shop owner | Manage the shop and its products, accept and prepare orders |
| Delivery Company | Company manager | Manage couriers, assign each ready order to a courier |
| Courier | Company employee | Receive deliveries, share their GPS position, confirm delivery |
| Admin | Platform admin | Approve shops and companies, manage accounts, follow statistics |

All five interfaces share the same start: splash and welcome screens, sign in, sign up with role choice, forgotten password, role-based navigation, and a Profile tab (photo, information, password, light/dark mode, sign out).

## Tech stack

| Part | Technology | Role |
| --- | --- | --- |
| Mobile app | React Native + Expo, JavaScript | Screens for the 5 interfaces (no TypeScript) |
| Backend | Firebase Cloud Functions + Express + Firebase Auth | One shared REST API (`/api/v1`) for all interfaces, user accounts and roles |
| Database | Cloud Firestore | One database for the whole team, with real-time updates |
| Maps and notifications | react-native-maps, expo-location, expo-notifications | Delivery map, GPS tracking, push notifications |

## Repository structure

Each member works only in their own folders.

```text
Delivergo-app/
├── src/
│   ├── theme/ components/          → shared (Safwan)
│   ├── navigation/ context/        → shared (Youssef)
│   └── features/
│       ├── customer/               → Youssef's frontend
│       ├── shopOwner/              → Safwan's frontend
│       ├── company/                → Ali's frontend
│       ├── courier/                → Hatim's frontend
│       └── admin/                  → Amine's frontend
├── functions/src/                  → SHARED BACKEND (API /api/v1)
│   ├── app.js  middlewares/  orders.js   → shared base (Ali)
│   └── routes/
│       ├── customer.js             → Youssef's backend
│       ├── shops.js                → Safwan's backend
│       ├── companies.js            → Ali's backend
│       ├── couriers.js             → Hatim's backend
│       └── admin.js                → Amine's backend
└── docs/                           Specification, mockups, Postman collection
```

A `CODEOWNERS` file names the owner of each folder: GitHub requires their approval before any merge that touches their code.

## Prerequisites

Install these tools before you start:

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/) LTS version (npm is included)
- [Visual Studio Code](https://code.visualstudio.com/)
- Java (required by the Firebase emulator)
- Firebase CLI: `npm install -g firebase-tools`
- The **Expo Go** app on your phone (Play Store or App Store)
- [Postman](https://www.postman.com/downloads/) to test your API routes
- A GitHub account, added as a **collaborator** on the repository by the project lead

> No access yet? Send your GitHub username to the project lead and accept the invitation you receive by email (or at https://github.com/notifications).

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

### 3. Create your branch from `develop`

Each member has one branch for their interface (see [Team](#team)):

```bash
git checkout develop
git pull origin develop
git checkout -b feature/<your-interface>-interface
```

For example: `feature/customer-interface`, `feature/courier-interface`.

### 4. Install the dependencies (once)

```bash
npm install
cd functions && npm install && cd ..
cp .env.example .env   # then fill in the values (never commit the .env file)
```

### 5. Run the project (every day)

The Firebase emulator runs the whole backend and database on your own computer, so you can test without breaking anyone else's data.

```bash
# Terminal 1: backend + database
firebase emulators:start

# Terminal 2: mobile app
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the camera app (iPhone). Your phone and your computer must be on the same Wi-Fi network.

## Team Git workflow

```text
main      ← final versions only
  ↑
develop   ← integration of the whole team's work
  ↑
feature/<interface>-interface ← one branch per member
```

**Rules to follow:**

- Each member works only on their own branch and in their own folders.
- Never change another member's code: ask them, or open a Pull Request they approve.
- Nobody pushes directly to `main` or `develop`.
- Finished work is merged into `develop` through a **Pull Request**, approved by the project lead and by the owner of any folder it touches.
- Every morning, pull `develop` to get the others' work.
- `main` only receives final versions.

### Daily workflow

```bash
# 1. Get the latest changes
git checkout develop
git pull origin develop

# 2. Go back to your branch and bring it up to date
git checkout feature/customer-interface
git merge develop

# 3. Work, then commit
git add .
git commit -m "feat(customer): add the cart screen"

# 4. Push your branch to GitHub
git push -u origin feature/customer-interface
```

Then open a Pull Request on GitHub: **base: `develop`** ← **compare: your branch**.

## Commit conventions

Format: `type(module): short description in the present tense`

| Type | Use | Example |
| --- | --- | --- |
| `feat` | New feature | `feat(shop-owner): add the product form` |
| `fix` | Bug fix | `fix(auth): fix the redirect after sign-in` |
| `docs` | Documentation | `docs: complete the README` |
| `style` | Formatting, no logic change | `style(customer): align product cards` |
| `refactor` | Code restructuring | `refactor(api): group API calls in a service` |
| `test` | Adding or fixing tests | `test(orders): test the status changes` |
| `chore` | Configuration, dependencies | `chore: update expo` |

Make small, regular commits with clear messages. They count toward each member's participation.

## Pull requests and code review

Before opening a Pull Request, check that:

- [ ] the app and the Firebase emulator start without errors;
- [ ] your branch is up to date with `develop` and has no conflicts;
- [ ] you tested your screens on a phone and your routes with Postman;
- [ ] ESLint and Prettier report no problems;
- [ ] no `.env` file, password or key is included;
- [ ] the description explains what changes, with a screenshot if it is visual.

The reviewer tests the branch, leaves comments, then approves.

## Code quality

- A clear folder structure (screens, components, services, navigation) and short files.
- Clear English names, reusable components, no copy-pasted code.
- API calls grouped in a service, with loading and error handling.
- Clean, indented code (**ESLint + Prettier**), useful comments and clear commits.
- Test data comes from the shared `seed` script (Admin account, categories, test shops and couriers).

## Security rules

- **Never** commit a `.env` file, password, API key or token.
- Secrets go in `.env` (ignored by Git). The `.env.example` file lists the variables without their values.
- If a secret was pushed by mistake, tell the project lead right away: it must be changed, not just removed from the code.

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
