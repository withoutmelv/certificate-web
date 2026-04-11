# Docker Deploy Design

Date: 2026-04-11

## Summary

Add a production-oriented Docker deployment path for the Next.js app using a single application container and external Supabase environment variables.

## Goals

- Build and run the app with Docker
- Keep deployment simple with one app service in Compose
- Avoid bundling local secrets into the image context

## Chosen Approach

- enable Next.js standalone output
- add a multi-stage `Dockerfile`
- add `.dockerignore`
- add `docker-compose.yaml` for the app service only
- document the flow in `README.md`
