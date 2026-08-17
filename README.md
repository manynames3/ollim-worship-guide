# Ollim Worship Busking Mission Guide

A responsive, Korean-first onboarding site for Ollim Worship's busking mission. It brings the worship, Flower + Bible Verse Share, and Prayer teams into one clear field guide, alongside the complete audio setup and soundcheck workflow.

## What is included

- Busking mission overview and team roles
- Signal flow from microphones and instruments to mains and in-ear monitors
- Step-by-step power, connection, software, output, and soundcheck guidance
- 12-channel map for the UA Apollo x4 and Behringer ADA8200
- Equipment reference for UAD Console, REAPER, microphones, instruments, QSC mains, and Voxfull IEMs
- Device-local interactive soundcheck checklist
- Responsive layouts for phones, tablets, and desktop screens

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Run the full validation suite with:

```bash
npm test
npm run lint
```

## Cloudflare Pages

The app uses Vinext's Cloudflare Worker output and packages it as an advanced-mode Pages Function so server-rendered metadata and client interactions remain intact.

```bash
npm run deploy:pages
```

The Pages configuration lives in `cloudflare-pages/wrangler.jsonc`.
