# AI Marketing Agent Architecture (Phase 1)

## Overview
This repository is scaffolded for a 6-phase implementation roadmap. Phase 1 includes:

- Monorepo structure
- FastAPI health and database connectivity checks
- React + Vite + Tailwind + Zustand frontend shell with routing
- SQLAlchemy models and initial Alembic migration
- Docker Compose baseline for core services
- GitHub Actions CI skeleton

## Core Services
- **API**: FastAPI + Uvicorn
- **Worker**: Celery + Redis
- **Database**: PostgreSQL 16
- **Cache/Broker**: Redis 7
- **Vector Store**: ChromaDB 0.4
- **Proxy**: Nginx

## Data Layer
The initial schema defines: `users`, `campaigns`, `content`, and `jobs`.
