---
title: Apex HTTP Server
summary: Production-style HTTP server in C++ with an epoll event loop, bounded thread pool, rate limiting and a fuzz-tested parser.
stack: [C++, Linux, epoll, GoogleTest, Docker, systemd]
featured: true
image: /images/projects/apex-1.jpg
screenshots: [/images/projects/apex-1.jpg, /images/projects/apex-2.jpg]
order: 3
---

Apex is an HTTP/1.1 server written from scratch in C++, built in phases from a basic socket server up to a tagged v1.0.0 release.

## What it does

- epoll-based event loop with a bounded thread pool and keep-alive connections
- HTTP correctness: HEAD, Content-Length handling, idle timeouts, request size limits, graceful shutdown
- Request routing, INI-style config, thread-safe logging
- Global fixed-window rate limiting that returns 429
- Prometheus-compatible /metrics endpoint

## Testing and performance

- GoogleTest unit and integration suites, including end-to-end tests over real sockets
- libFuzzer + ASan harness on the request parser: 1.8M+ iterations, zero crashes
- Benchmarked with wrk and perf; profiling showed logging was the largest bottleneck, which led to a fix for synchronous console output blocking worker threads

## Deployment

Multi-stage Docker build with a non-root runtime image, plus a hardened systemd service unit.

## Roadmap

TLS and reverse proxy mode are deferred to a later release.

## Performance investigation: a 3x throughput drop

After v1.0.0, the same binary benchmarked at ~24k req/s on one run and ~8-9k on the next.

**Ruling things out.** I checked rate limiter contention, thermal throttling and stale TIME_WAIT connections. None of them explained it.

**The cause.** The logger wrote every entry to `std::cout` regardless of level. With a terminal attached, worker threads blocked on synchronous terminal writes under load.

**The proof.** Redirecting the server's output to `/dev/null` brought ~24k req/s back on the same binary.

**The fix.** A separate `console_level_` threshold (default WARN) decouples console output from file logging.

**What's still open.** The logger is still synchronous. Moving log I/O to a queued writer, so it can never affect request latency, is deferred work.

**Takeaway.** Benchmark with output redirected from the start, and gate output by level from day one.

## Architecture

```mermaid
flowchart LR
  C["Clients"] --> E["epoll event loop"]
  E -->|"ready connection"| P["Worker thread pool"]
  P --> H["HttpParser"]
  H --> RL{"Rate limiter"}
  RL -->|"over limit"| R429["429 Too Many Requests"]
  RL -->|"allowed"| RT["Router"]
  RT --> S["Static files"]
  RT --> M["/metrics"]
  P -->|"keep-alive: re-arm"| E
  M --> PR["Prometheus, then Grafana"]
```
