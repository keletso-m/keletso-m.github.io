---
title: Sentinel
summary: Security monitoring and fraud detection system with explainable 0-100 risk scoring, incident workflows and a live dashboard.
stack: [Python, FastAPI, SQLite, React]
repo: https://github.com/keletso-m/Security-monitoring-and-Fraud-Detection-System
featured: true
order: 1
---

Sentinel ingests security and transaction events, scores them for risk, and raises alerts that analysts can triage through an incident workflow.

## What it does

- Activity detector and transaction scorer feed a central risk engine that produces an explainable 0-100 score
- Event correlation links related events, with per-user and per-entity history
- Alert handler with console and NDJSON log output
- Incident severity workflow with states
- JWT authentication and authorization, plus API rate limiting
- Event simulator/agent for generating realistic traffic
- MCP server exposing read-only tools over Streamable HTTP, and a voice demo
- React dashboard (overview, incidents, event submission, search/filter) and Swagger/OpenAPI docs

## Roadmap

Email/SMS alerts via Twilio, then a Kafka event pipeline, Prometheus metrics and Grafana.
