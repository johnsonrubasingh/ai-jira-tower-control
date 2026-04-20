# AI Jira Tower Control

Monorepo scaffold for an AI-assisted Jira executive reporting platform.

- `apps/frontend`: Next.js frontend
- `apps/backend`: NestJS backend
- `packages/shared`: shared domain models, fixtures, metrics, and risk rules
- `packages/config`: shared environment helpers

This implementation is fixture-driven first. Live Jira OAuth stays out of the runtime path until a separate development credential or Atlassian 3LO app is configured.

