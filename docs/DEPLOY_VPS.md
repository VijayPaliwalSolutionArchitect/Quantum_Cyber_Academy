# Deploying Quantum Cyber Academy to a Linux VPS

**Last Updated:** `2026-12-25`  
**Stack:** Next.js 15 (App Router) + Prisma ORM + PostgreSQL + Caddy TLS

## 1. Server Preparation (Ubuntu 24.04 LTS)
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs postgresql postgresql-contrib caddy
```

## 2. Clone & Configure `.env`
```bash
git clone https://github.com/VijayPaliwalSolutionArchitect/Quantum_Cyber_Academy.git /opt/quantum-cyber-academy
cd /opt/quantum-cyber-academy
cp .env.example .env
```
Set production `DATABASE_URL`, `JWT_SECRET`, Razorpay/Stripe/PayPal webhook secrets, and `NEXT_PUBLIC_APP_URL=https://your-domain.com`.

## 3. Database Migration & Build
```bash
npm ci
npx prisma migrate deploy
npm run build
```

## 4. Systemd Service (`/etc/systemd/system/qca-web.service`)
```ini
[Unit]
Description=Quantum Cyber Academy Next.js Server
After=network.target postgresql.service

[Service]
WorkingDirectory=/opt/quantum-cyber-academy
EnvironmentFile=/opt/quantum-cyber-academy/.env
Environment=NODE_ENV=production
ExecStart=/usr/bin/npm run start -- -p 3000
Restart=always

[Install]
WantedBy=multi-user.target
```
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now qca-web
```

## 5. Reverse Proxy (`/etc/caddy/Caddyfile`)
```caddy
your-domain.com {
    reverse_proxy 127.0.0.1:3000
}
```
```bash
sudo systemctl reload caddy
```
