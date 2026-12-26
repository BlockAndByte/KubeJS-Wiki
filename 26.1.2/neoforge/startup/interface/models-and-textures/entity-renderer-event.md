---
title: Check the entity renderer registry event
topic_id: core.startup.entity-renderer-event
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.entity-renderer-event.example
section: Startup scripts
related:
  - core.client.atlas-sprite
  - core.startup.block-renderer-event
  - core.client.block-model
  - core.client.item-definition
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ClientEvents.entityRendererRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.entityRendererRegistry` fires. |

The example reads `event.register` from the callback parameter.

## Example

```javascript
// Handle ClientEvents.entityRendererRegistry with the callback below.
ClientEvents.entityRendererRegistry(event =>
	console.info('CORE_ENTITY_RENDERER ' + typeof event.register))
```

## What it does

Logs `function` when the client opens registration for entity renderers. Put this listener in startup scripts even though the event belongs to `ClientEvents`. It checks the registration method without replacing anything.
