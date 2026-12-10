---
title: Sentinel
summary: Real-time security monitoring and fraud detection with explainable 0-100 risk scores, a live dashboard and a voice-queryable MCP interface.
stack: [Python, FastAPI, SQLite, React, MCP, GitHub Actions]
repo: https://github.com/keletso-m/Security-monitoring-and-Fraud-Detection-System
featured: true
image: /images/projects/sentinel.gif
screenshots: [/images/projects/sentinel-1.jpg, /images/projects/sentinel-2.jpg]
order: 1
---

Sentinel watches user activity and transactions, scores each event for risk from 0 to 100, and raises an incident when something looks dangerous, always with the exact reasons behind the score. Incidents can be worked through a live dashboard, a REST API, or by asking an AI assistant through a built-in Model Context Protocol (MCP) server.

## Why it exists

Most monitoring tools hand you a number and leave you to work out what it means. In Sentinel every flag is explainable: an incident carries the signals that produced it, such as seven failed logins against a threshold of five, access at 04:00 UTC and a never-seen IP, so an analyst can judge it in seconds.

## Features

- **Explainable risk engine:** rule-based signals blended into a 0-100 score and a severity level (LOW to CRITICAL), with every reason stored on the incident
- **Activity and transaction scoring** through the same engine
- **Live dashboard:** React app with login, overview, and an incidents view with search, filters and auto-refresh
- **Authenticated API:** FastAPI with JWT auth, admin and viewer roles, and rate limiting
- **MCP server:** five read-only tools over the Streamable HTTP transport, run as a separate process with its own read-only account
- **Voice demo:** a browser page that listens, calls the MCP tools and speaks the answer
- **Simulator** that generates realistic normal and malicious activity
- **Tooling:** one-command start/stop script and a check script that verifies the stack, including MCP transport rules (Origin validation, protocol version, session handling)

## Testing

pytest suite with all tests passing, run on every push through GitHub Actions.

## Security model

Least privilege for assistants (read-only MCP account), local-only binding by default with DNS-rebinding protection, hashed passwords, and secrets kept out of git.

## Known gaps and roadmap

Stated openly, as in the README:

- The MCP endpoint has no client authentication yet, which is fine on localhost but needs fixing before network exposure ([issue 21](https://github.com/keletso-m/Security-monitoring-and-Fraud-Detection-System/issues/21))
- Voice routing uses keyword rules, not a language model ([issue 22](https://github.com/keletso-m/Security-monitoring-and-Fraud-Detection-System/issues/22))
- The dashboard doesn't yet cover every backend capability
- Per-IP rate limiting, alert routing by severity, and real data sources beyond the simulator

## Architecture

```mermaid
flowchart LR
  SIM["Simulator"] -->|"activity and transactions"| API["FastAPI (JWT, roles, rate limiting)"]
  API --> ENG["Risk engine: rule-based signals"]
  ENG -->|"0-100 score, severity, reasons"| DB[("SQLite")]
  UI["React dashboard"] -->|"login, incidents"| API
  MCP["MCP server (separate process, read-only account)"] -->|"read-only tools"| API
  AI["AI assistant / voice demo"] -->|"asks questions"| MCP
```
