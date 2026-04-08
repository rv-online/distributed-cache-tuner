# Distributed Cache Tuner

TypeScript systems project for modeling cache hit behavior, eviction pressure, and tuning recommendations.

## Why This Exists

Framed like an internal performance engineering tool that helps teams reason about cache strategy instead of tuning blindly.

## What This Demonstrates

- cache-policy reasoning and performance-focused outputs
- infrastructure-style metrics rather than UI scaffolding
- clear simulation boundaries and deterministic tests

## Architecture

1. workload inputs are reduced into request and miss patterns
1. tuning logic compares strategies and pressure thresholds
1. reports recommend configuration adjustments with clear rationale

## Run It

```bash
npm test
npm run build
```

## Verification

Run `npm test` and `npm run build` to validate the simulation and compile surface.
