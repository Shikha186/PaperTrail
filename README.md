# 📄 PaperTrail: Order Tracking App

A small app that helps the operations team spot late orders early and lets customers check where their order stands.

## ✨ Features
- Order list with due dates and **Late / At risk** flags
- Filters by stage and flag, with summary cards
- Next, Hold and Resume actions, checked by the server
- History of each change: what, when and who
- Customer status page (reference + email)
- "Which 10 today?" priority view

## 🛠️ Tech Stack
| Part | Tools |
|---|---|
| Frontend | React, TypeScript, Vite, CSS |
| Backend | Node.js, Express, TypeScript |
| Database | SQLite (`better-sqlite3`) |
| Tests | Vitest |

## 🚀 Run Locally
Requires Node.js. After cloning, run these in the project folder:

```bash
npm install    # installs everything and loads sample data
npm run dev    # starts server and client; open the Vite link
npm test       # runs the tests
```

Running `npm install` again may reset the sample data.

**Try the customer page:** `PT-1001` with `asha.menon@example.com`

## 🧭 Approach
1. Wrote the date and stage-move rules as small functions with tests.
2. Created `orders` and `history` tables and a seed script.
3. Built the API so invalid moves are rejected on the server.
4. Built the React pages, then the priority view.

```
client/   React pages and components
server/   API, rules, database and tests
```

## 🤔 Choices Where Rules or Data Were Unclear
- A hold does **not** pause the due date.
- Public holidays are ignored, as the task says.
- Emails are trimmed and lowercased.
- Orders with the same email and service are flagged as possible duplicates, not removed.
- A missing hold reason shows "Reason not recorded".
- `neededBy` affects priority, not the Late / At risk flags.
- Customers don't see hold reasons, staff names or history.
- "Today" is fixed to 2027-01-11 in `server/src/dates.ts`. History uses this date with the real UTC time.

## 🎯 Part 2: Which 10?
**How it picks:** It skips delivered orders and sorts by the earlier of the due date and needed-by date, so the most urgent promise comes first. Ties go to issued orders (only delivery is left), then the oldest. On-hold orders stay in because a blocked order may need chasing.

**Where it picks badly:** An order waiting on an outside authority can rank high although the team can do nothing today.

**What I'd ask first:** Which orders can your team act on today? Are some customers or services more urgent? Do all orders take the same effort?


## 📚 What Was New to Me
TypeScript and relational databases (SQLite). I had not used either in my projects before.

- **How I learned:** I learned by building this app in small steps with Claude's help. I started with the due date and move rules, ran their tests, then created the database tables and connected them to the API. In TypeScript, I used types such as `Order` to describe the shape of my data. In SQLite, I used an `orders` table and a `history` table linked by the order reference.
- **What confused me:** How the two tables relate. An order is stored once in `orders`, but it can have many rows in `history`, each pointing back to it through `reference`.
v

## 🤖 How I Used AI
I used Claude for planning, assistance in writing code, UI styling, debugging.

- **What I checked:** ran the app, checked the Late / At risk flags, moved an order and viewed its history, and tried the customer page. ✏️
- **What it got wrong:** the server setup left out the `vite` package, so tests would not start until I installed it.

## 🔜 Unfinished and Next
- No login or rate limiting
- No automated API tests
- Customers on hold aren't told what to do; I'd add a customer-friendly message
- Not hosted

**Time spent:** 3 hours 30 minutes


## 🎥 Demo Video
[Watch the demo video](<[drive link](https://drive.google.com/file/d/1r6AX1iXfVpuyUasywYLPwPl2WxSBlsmY/view?usp=sharing)>)

## 📸 Screenshots
**Order list**
![Team page](<Screenshot 2026-12-30 124031.png>)

**Which 10 today?**
![Which 10 today list after filtering](<Screenshot 2026-12-30 124009.png>)

**Customer status page**
![Customer status page](<Screenshot 2026-12-30 123710.png>)