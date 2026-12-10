---
status: in-progress
title: EventForge
summary: Event-driven system showing reliable async processing with SQS-backed workers, idempotency, exponential-backoff retries and a dead-letter queue.
stack: [Java 21, Spring Boot, PostgreSQL, AWS SQS, Angular, Docker, GitHub Actions]
repo: https://github.com/keletso-m/EventForge
featured: false
image: /images/projects/eventforge-1.jpg
screenshots: [/images/projects/eventforge-1.jpg, /images/projects/eventforge-2.jpg]
order: 4
---

How do distributed systems reliably process work? EventForge is built to answer that: durable storage, queue-based decoupling, independent workers, idempotency, retries with backoff, and a dead-letter queue.

Clients submit events over a REST API. Each event is persisted, placed on a queue, and processed by independent workers that scale separately from the API. An Angular dashboard shows every event's status.

## How it works

- **Ingestion:** the event is saved as PENDING and its ID sent to SQS before the API returns 201, so it is durable before any processing starts
- **Idempotency:** SQS delivers at least once, so a worker claims each event with an atomic conditional update. Only one worker can win, and messages for finished events are discarded
- **Retries with backoff:** on failure the worker increments the attempt count and changes the message's visibility timeout to 5s, 10s, 20s and so on (capped at 5 minutes), so the message is redelivered after the delay
- **Dead-letter handling:** after 3 receives, the redrive policy moves the message to a DLQ, where a second poller marks the event FAILED

**Event lifecycle:** PENDING → PROCESSING → COMPLETED. On failure: RETRYING → PROCESSING again, and after repeated failures FAILED (via the DLQ).

## Scaling

The API and the workers are the same Spring Boot image. A single setting decides whether an instance polls the queue, so API and worker containers deploy and scale independently (`docker compose up -d --scale worker=3`).

## Running it

Docker Compose brings up the whole stack: Postgres, LocalStack (SQS), the API, workers and the Angular dashboard served by nginx. Queues and the redrive policy are created automatically on startup.

## Testing and CI

Unit tests and the UI build run on every push through GitHub Actions.

## Known limitations

- A worker crash mid-processing leaves the event stuck in PROCESSING
- The processing step is simulated; a dedicated failing event type demonstrates the retry path
- The dashboard polls every 2 seconds rather than using push updates

## Roadmap

- Reaper that reclaims stale PROCESSING events
- Kubernetes manifests, tested on a local kind cluster
- Deployment to AWS: EKS, ECR, SQS and RDS

## Architecture

```mermaid
flowchart LR
  C["Client"] -->|"submit event"| API["REST API (Spring Boot)"]
  API -->|"1. save as PENDING"| DB[("PostgreSQL")]
  API -->|"2. send event ID"| Q["SQS queue"]
  API -->|"3. return 201"| C
  Q --> W["Workers (scale independently)"]
  W -->|"atomic claim"| DB
  W -->|"on failure: backoff via visibility timeout"| Q
  Q -->|"retries exhausted"| DLQ["Dead-letter queue"]
  UI["Angular dashboard"] -->|"event status"| API
```
