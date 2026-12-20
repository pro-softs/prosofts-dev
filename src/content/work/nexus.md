---
title: "Nexus"
description: Self-maintaining software. An AI maintenance team that notices production problems, fixes them, proves the fix, and ships it after a human approves. People only review and handle the hard cases.
role: Personal project, in progress
stack: ["Next.js", "React", "TypeScript", "Postgres (RLS)", "Supabase migrations", "Claude agents", "Self-hosted runner", "Playwright", "Vitest + PGlite"]
link: https://nexus.prosofts.dev
order: 0
---
<!-- TODO CONFIRM: Nexus start date -->

## The problem
Small teams spend a large share of their time on maintenance: chasing errors, reproducing bugs, small fixes, and client requests. AI coding tools can write the fix, but someone still has to notice the problem, write the ticket, supervise the agent, check the result, and close the loop.

## What I built
Nexus is an autonomous maintenance layer for a codebase. It closes the loop from "something broke" to "fix confirmed live", and asks a person only where judgment matters.

The owner sees one screen, **Needs you**: approvals with evidence, and the tough cases Nexus refuses to guess on, such as payments, auth, database migrations, or anything it couldn't reproduce.

## How it works
- **Notices on its own.** Sentry issues and spikes, OpenTelemetry error logs (grouped, capped, scrubbed of personal data), failed deploys, and synthetic site checks.
- **Takes requests where people already are.** A Linear ticket assigned to Nexus, a tag in Slack, or a client message on WhatsApp. Linear stays the single task list.
- **Plans before coding.** Task type, approach, risk and blockers. If a UI task has no design, it asks the person who assigned it for one (a prototype or artifact link) instead of inventing a layout.
- **Fixes and proves it.** Coding agents run on the customer's own machine. Nexus reproduces the bug first, runs the app locally, and attaches before and after screenshots or video.
- **Independent review.** A separate agent reviews the exact commit. A verdict for any other commit doesn't count.
- **Ships safely.** Per-repository branch rules. Urgent small fixes go to production; everything else goes to staging, then a promotion pull request once it's approved there.
- **Confirms live.** It watches Sentry and the logs after release. When the error stops, it resolves the issue; when the error comes back, it reopens the task.

## Design decisions I'm proud of
- **Humans approve, agents never merge on their own.** Merges happen in exactly one place, from an approved review.
- **"Tough case" escalation instead of guessing.** For payments, auth, migrations, data deletion, failed reproduction, or low confidence.
- **Quiet by design.** Nexus replies only where it was asked and tags the asker. The one unprompted alert is "production is down".
- **Least privilege.**
  - Agents run without code-host tokens.
  - Network access goes only through a proxy that allows package registries and model APIs.
  - Secrets are encrypted and redacted from logs.
  - Dependencies must be pinned and at least 7 days old.
  - Outside text (tickets, errors, messages) is always treated as data, never instructions.
- **Multi-tenant from day one.** Every row belongs to a workspace, enforced with Postgres row-level security.

## Tech
- **App and worker:** Next.js (App Router), React and TypeScript.
- **Data:** Postgres and Supabase migrations.
- **Agents:** Claude agents, plus a background worker for agents and schedules.
- **Runner:** a self-hosted runner daemon that runs coding sessions and Playwright.
- **Tests:** Vitest, with an in-process Postgres (PGlite) so the database tests run against the real migrations.
- **UI:** a custom component kit.

## Integrations
GitHub, GitLab, Linear, Slack, WhatsApp, Sentry, OpenTelemetry and Vercel.
