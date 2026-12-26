---
title: Check the particle provider event
topic_id: core.client.particle-event
kind: guide
folders:
  - client_scripts
examples:
  - core.client.particle-event.example
section: Client scripts
related:
  - core.client.particle-textures
  - core.client.sound-definition
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`ClientEvents.particleProviderRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.particleProviderRegistry` fires. |

The example reads `event.register` from the callback parameter.

## Example

```javascript
// Handle ClientEvents.particleProviderRegistry with the callback below.
ClientEvents.particleProviderRegistry(event =>
	console.info('Particle registration ' + typeof event.register))
```

## What it does

Logs the type of `event.register` during client particle provider registration. It printed `function`. This listener leaves existing particles alone.
