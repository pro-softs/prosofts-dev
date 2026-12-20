---
title: Eqaro Guarantees
description: Architected the backend of a rental guarantee platform and ran it through 5× growth with zero downtime, plus its AI systems.
role: Senior engineer & tech lead (via WeDigIT), 2022–25
stack: ["Node.js", "AWS", "LLMs", "WhatsApp"]
order: 4
---
<!-- TODO CONFIRM: link, results, quote -->

## Context
Eqaro Guarantees is a rental guarantee platform, part real estate and part insurtech: it gives landlords a guarantee on behalf of tenants. Its work runs on identity checks, underwriting and claims.

## Problem
The backend was a fragile monolith. Claims lived in spreadsheets, inboxes and WhatsApp threads. Verification was manual. Tenants and landlords asked questions on WhatsApp and waited for answers.

## What I built
I architected a modular backend and moved the monolith onto it: auth, KYC, underwriting, audit and logs, and claims, with third-party APIs for KYC, payments and underwriting. It went through 5× growth with zero downtime. I also built three AI systems:

- **KYC verification** using LLMs.
- **A WhatsApp agent** for property recommendations and claims.
- **An AI claims-management platform** that replaces the spreadsheets, inboxes and WhatsApp threads.

## The hard part
KYC depended on Indian vendors for PAN and Aadhaar checks, and any of them could fail at random. I set up backup vendors so a failed check moved to another provider instead of stopping the user, and tracked each vendor's usage. The underwriting AI then worked on top of those results.

## Result
5× growth on the backend, zero downtime.

## My role vs theirs
Tech lead for the backend and the AI systems, through my consultancy WeDigIT.
