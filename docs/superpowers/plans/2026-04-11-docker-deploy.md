# Docker Deploy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a verified Dockerfile and docker-compose.yaml for deploying the app with external Supabase configuration.

**Architecture:** Use Next.js standalone output and a multi-stage Node Alpine image. Keep Compose limited to the web app service and pass Supabase settings through runtime environment variables.

**Tech Stack:** Next.js 16, Node 20 Alpine, Docker, Docker Compose

---

## File Map

- Modify: `next.config.ts`
- Create: `.dockerignore`
- Create: `Dockerfile`
- Create: `docker-compose.yaml`
- Modify: `README.md`
