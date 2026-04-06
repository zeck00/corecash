<p align="center">
  <img src="app/public/logo.png" alt="Core Cash" width="160" />
</p>

<h1 align="center">Core Cash</h1>

<p align="center">
  <strong>Open-source core deposit tracker for auto repair shops.</strong>
  <br />
  <br />
  <a href="#-getting-started">Setup Guide</a> · <a href="#-features">Features</a> · <a href="#-stack">Stack</a>
</p>

<br />

<p align="center">
  <img src="https://img.shields.io/badge/NEXT.JS_16-000000?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/SUPABASE-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/TAILWIND_V4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
</p>

---

Independent auto repair shops pay **core deposits** ($20–$300+) on every remanufactured part. Return the old core within 30 days → get the deposit back. Miss it → money gone.

Most shops track this on sticky notes. They lose **$200–$500/month**.

**Core Cash** is the standalone, self-hostable tool that fixes this. Log it, track it, get reminded, get paid back.

<br />

## ⚡ Features

```
📝 Log a Core         → Part, supplier, deposit, deadline. 30 seconds.
🚨 Urgency Dashboard  → Color-coded by days remaining. Overdue = black.
📧 Email Reminders    → Auto-nudge at 7, 3, and 1 day before deadline.
✅ Mark Returned       → Track refund received, disputed, or write it off.
📊 Monthly P&L        → Deposited vs recovered vs lost. Recovery rate %.
```

<br />

## 🏗️ Stack

```
Next.js 16        App Router, Server Actions, TypeScript
Tailwind v4       + shadcn/ui components
Supabase          PostgreSQL, Row-Level Security, Auth
Resend            Transactional email reminders
```

<br />

## 🚀 Getting Started

**Prerequisites:** Node 18+, Docker (for local Supabase)

```bash
# 1. Clone
git clone https://github.com/zeck00/corecash.git && cd corecash

# 2. Install
cd app && npm install

# 3. Environment
cp .env.example .env.local
# → Fill in Supabase + Resend keys

# 4. Database
cd .. && supabase start
psql postgresql://postgres:postgres@127.0.0.1:54322/postgres -f supabase/migrations/20260406000000_init.sql

# 5. Run
cd app && npm run dev
```

Open **http://localhost:3000** → Sign up → Start logging cores.

<br />

## 🔒 Security

- Row-Level Security on every table — users only see their own data
- Auth checks on every server action and protected route
- Zod validation on all form inputs before touching the DB
- Service role key isolated to a single cron endpoint
- Zero secrets exposed to the client bundle

<br />

## 🤝 Contributing

PRs welcome. Open an issue first for major changes.

<br />

## 📄 License

MIT with [Commons Clause](https://commonsclause.com/) — free to use, modify, and self-host. Commercial use (selling as a hosted service) requires a license from the author. See [LICENSE](LICENSE) for details.

---

<p align="center">
  Built with 🛠️ by <a href="https://ziad.us"><strong>Ziad</strong></a>
</p>
