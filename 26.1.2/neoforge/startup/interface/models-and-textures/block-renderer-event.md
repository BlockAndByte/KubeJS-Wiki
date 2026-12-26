---
title: Check the block entity renderer event
topic_id: core.startup.block-renderer-event
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-renderer-event.example
section: Startup scripts
related:
  - core.client.atlas-sprite
  - core.startup.entity-renderer-event
  - core.client.block-model
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ClientEvents.blockEntityRendererRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ClientEvents.blockEntityRendererRegistry` fires. |

The example reads `event.register` from the callback parameter.

## Example

```javascript
// Handle ClientEvents.blockEntityRendererRegistry with the callback below.
ClientEvents.blockEntityRendererRegistry(event =>
	console.info('Block entity registration ' + typeof event.register))
```

## What it does

Logs the type of `event.register` when the client opens block entity renderer registration. It printed `function`. No renderer is changed.
