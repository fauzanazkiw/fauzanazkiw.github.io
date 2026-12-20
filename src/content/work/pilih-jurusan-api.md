---
area: "Internship project"
title: "Pilih Jurusan REST API"
order: 3
summary: "RESTful API for a web Pilih Jurusan, developed during my internship at PT Pilihanmu Indonesia Jaya with Laravel, PostgreSQL, Docker and GitHub Actions."
status: released
role: "Backend Web Developer Intern"
years: "Sep – Dec 2024"
stack:
  [
    "Laravel",
    "PHP",
    "PostgreSQL",
    "Eloquent ORM",
    "Docker",
    "Nginx",
    "GitHub Actions",
    "Git Flow",
  ]
stats:
  - value: "Laravel"
    label: backend framework"
  - value: "PostgreSQL"
    label: "entities in the ERD"
  - value: "Docker · Git"
    label: "CI/CD"
---

## Why it exists

PT Pilihanmu Indonesia Jaya needed a backend for a web Pilih Jurusan. I joined as a Backend Web Developer Intern and worked on the REST API that serves it.

## What I built

- **RESTful API endpoints** with Laravel pattern.
- **A PostgreSQL database**, starting from an ERD with entities and implemented with Eloquent ORM and migrations.
- **A container-based dev environment** using Docker, a Dockerfile and Nginx.
- **Automated testing and deployment** with GitHub Actions CI/CD.

## The hard parts

### 1. Designing the database first

The features depended on getting the relationships right. The ERD with 6+ entities became the blueprint for the migrations and Eloquent models.

### 2. Deploying by hand doesn't scale

I automated testing and deployment with GitHub Actions CI/CD, which reduced manual deployment. Code quality was kept through Git Flow, regular code reviews and Composer dependency management.

## What changed

web Pilih Jurusan has 8+ working REST endpoints, a containerised development environment and a CI/CD pipeline that handles deployment.
