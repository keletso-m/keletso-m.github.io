---
title: TeamOps
summary: Enterprise incident and risk management platform combining incident tracking, a risk matrix and security operations.
stack: [TypeScript, React, NestJS, PostgreSQL, Prisma]
featured: false
order: 5
status: in-progress
---

TeamOps brings incident management, enterprise risk management and security operations into one platform, modeled on tools like PagerDuty, Jira Service Management and ServiceNow.

## Features

- Multi-role access control (Admin, Engineer, Security Analyst, Auditor) with JWT and RBAC
- Incident lifecycle tracking
- Risk assessment matrix (likelihood x impact) linked to incidents
- Suspicious activity detection that auto-creates incidents
- Immutable audit logs with multi-format export
- IP blocklisting and a firewall rule engine
