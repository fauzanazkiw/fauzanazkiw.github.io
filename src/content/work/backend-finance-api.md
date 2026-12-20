---
area: "Personal project"
title: "Backend Finance API"
order: 1
summary: "A personal finance management REST API built with Go (Gin) and PostgreSQL using Clean Architecture, secured with JWT access and refresh tokens."
status: released
role: "Built it"
years: "Aug 2026"
stack: ["Go", "Gin", "PostgreSQL", "Clean Architecture", "JWT"]
stats:
  - value: "Go · Gin"
    label: "language and web framework"
  - value: "PostgreSQL"
    label: "database"
  - value: "JWT"
    label: "access + refresh tokens"
---

## Why it exists

I wanted to build a personal finance management API end to end while going deeper into Go. It is a personal project: a place to apply Clean Architecture, database design and authentication on a real, working REST API.

## What I built

A RESTful API for personal finance management, written in Go with Gin and backed by PostgreSQL.

- **Clean Architecture:** handlers, use cases and repositories are separate layers, with the database behind repository interfaces.
- **JWT authentication:** access tokens paired with refresh tokens.
- **Auth middleware:** sensitive endpoints sit behind middleware that checks the token before the handler runs.
- **PostgreSQL:** the schema and queries live behind the repository layer, so the business logic doesn't know the database.

## The hard parts

### 1. Keeping the layers honest

Clean Architecture only pays off if the dependency rule is kept: business logic must not import Gin or the database driver. I kept HTTP details in the handlers and persistence in the repositories, so either could change without touching the other.

### 2. Access and refresh tokens together

A single long-lived token is a liability. The API issues an access token with a separate refresh token, and middleware rejects requests whose access token is missing, malformed or expired.

## What changed

It is a working personal project from August 2026. It is where I put the Go I learned from the Hacktiv8 workshop and the Cursa courses into a complete API of my own.
