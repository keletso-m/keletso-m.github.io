---
title: EventForge
summary: Distributed event processing system with SQS-backed workers, retries with backoff, a dead-letter queue and an Angular UI.
stack: [Java, Spring Boot, PostgreSQL, AWS SQS, Docker, Angular]
featured: false
order: 4
---

EventForge demonstrates asynchronous processing with independent, horizontally scalable workers.

## How it works

A REST API ingests events and persists them to PostgreSQL, then places them on an SQS queue. Separate worker processes poll the queue and process events.

## Reliability features

- Idempotent workers with atomic claim of each event
- Retries with exponential backoff and a max attempt count
- Redelivery after SQS visibility timeout
- Dead-letter queue with its own poller
- Event status lifecycle: PENDING, PROCESSING, COMPLETED, RETRYING, FAILED

## Frontend

Angular UI (separate repo) with an event list and a submit form.

## Local development

Docker Compose runs PostgreSQL and LocalStack so the full flow works without an AWS account.

## In progress

Dockerfiles, Kubernetes manifests and an optional AWS EKS deployment.
