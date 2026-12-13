---
status: in-progress
title: TaskFlow
summary: Jira-inspired project and task management platform built on Clean Architecture with real-time Kanban updates.
stack: [C#, .NET 10, ASP.NET Core, Blazor, EF Core, PostgreSQL, SignalR, Docker]
repo: https://github.com/keletso-m/TaskFlow
featured: true
order: 2
image: /images/projects/taskview1.png
---

TaskFlow is a Jira-style project management app: projects, members with roles, tasks, and a live Kanban board.

## What it does

- Register/login with ASP.NET Core Identity and JWT authentication
- Project CRUD with role-based membership
- Task management: CRUD, assignment, priorities, statuses, and an activity log, all with role checks
- Kanban board with real-time updates over SignalR
- Global exception handling and structured logging

## Architecture

Clean Architecture split into Core, Application, Infrastructure, API and Web (Blazor) layers, with EF Core and PostgreSQL for persistence.

## Testing and delivery

xUnit suite with 6 unit and 15 integration tests. Dockerfile, Docker Compose and a GitHub Actions CI workflow are in place; Azure deployment is next.
