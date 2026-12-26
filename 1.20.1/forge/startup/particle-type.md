---
title: "Register a particle type"
topic_id: core.startup.particle-type
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.particle-type.example1
---

Save this in `kubejs/startup_scripts/particle-type.js`. Restart the server.

## Syntax

`event.create(id).overrideLimiter(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'puff'` | Registry name for the new entry. |
| `enabled` | `true` | Requests that the particle limiter be overridden. |

## Example

```javascript
// Select the particle type registry and create a type with the override enabled.
StartupEvents.registry('particle_type', event => event.create('puff').overrideLimiter(true))
```

## What it does

The new particle type reported its limiter override as true. This checks registration only.
