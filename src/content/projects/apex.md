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
