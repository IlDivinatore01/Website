# 🌐 Portfolio Website

Personal portfolio website built with modern technologies.

[![Vue.js](https://img.shields.io/badge/Vue.js-3-4FC08D?logo=vue.js)](https://vuejs.org/)
[![Bun](https://img.shields.io/badge/Bun-Runtime-000000?logo=bun)](https://bun.sh/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)

**Live:** [simonemiglio.eu](https://simonemiglio.eu)

> 📌 **Primary Repository:** [Forgejo](https://forgejo.it/simonemiglio/Website)  
> 🪞 **Mirrors:** [GitHub](https://github.com/IlDivinatore01/Website) • [GitLab](https://gitlab.com/simonemiglio/Website) • [Codeberg](https://codeberg.org/simonemiglio/Website)

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Development](#-development)
- [Production Build](#-production-build)
- [Deployment](#-deployment)

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | Vue 3 + Vite | SPA framework & build tool |
| **Backend** | ElysiaJS + Bun | API server |
| **Language** | TypeScript | Type safety |
| **Styling** | CSS3 | Custom design |
| **Container** | Podman | Production deployment |

---

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/docs/installation) (v1.0+)

### Installation

```bash
# Clone the repository
git clone https://forgejo.it/simonemiglio/Website.git
cd Website

# Install and run backend
cd backend
bun install
bun run dev

# In a new terminal - install and run frontend
cd frontend
bun install
bun run dev
```

### Access

| Service | URL |
|---------|-----|
| Frontend (dev) | http://localhost:5173 |
| Backend API | http://localhost:3000 |
| API Docs | http://localhost:3000/api/docs |

---

## 📁 Project Structure

```
Website/
├── backend/                 # ElysiaJS API Server
│   ├── src/
│   │   ├── modules/         # API endpoints
│   │   │   ├── bio/         # Personal info
│   │   │   ├── projects/    # Portfolio projects
│   │   │   ├── skills/      # Technical skills
│   │   │   └── connect/     # Contact endpoints
│   │   └── index.ts         # Entry point
│   ├── Containerfile        # Production container
│   └── package.json
│
├── frontend/                # Vue 3 SPA
│   ├── src/
│   │   ├── components/      # Vue components
│   │   │   ├── layout/      # Header, Footer
│   │   │   └── sections/    # Page sections
│   │   ├── App.vue          # Root component
│   │   └── main.ts          # Entry point
│   ├── public/              # Static assets
│   ├── Containerfile        # Production container
│   └── package.json
│
└── README.md
```

---

## 💻 Development

### Backend Development

```bash
cd backend
bun run dev    # Starts with hot-reload on port 3000
```

The backend auto-restarts on file changes.

### Frontend Development

```bash
cd frontend
bun run dev    # Starts Vite dev server on port 5173
```

Vite provides Hot Module Replacement (HMR) for instant updates.

### API Proxy

The frontend dev server is configured to proxy `/api/*` requests to the backend at `localhost:3000`.

---

## 📦 Production Build

### Frontend

```bash
cd frontend
bun run build
```

Creates optimized static files in `frontend/dist/`.

### Backend

The backend runs TypeScript directly with Bun in production:

```bash
cd backend
bun src/index.ts
```

---

## 🚢 Deployment

This project is designed for deployment with **Podman** on a Linux server.

### Container Images

Both `frontend/` and `backend/` include `Containerfile` definitions:

```bash
# Build frontend
cd frontend
podman build -t portfolio-frontend .

# Build backend
cd backend
podman build -t portfolio-backend .
```

### Infrastructure

For full server deployment including reverse proxy, see the [Homelab](https://forgejo.it/simonemiglio/Homelab) repository which contains:

- Pod YAML definitions
- Caddy reverse proxy configuration
- Systemd Quadlet integration

---

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.

---

**Created by [Simone Miglio](https://simonemiglio.eu)** 🇮🇹