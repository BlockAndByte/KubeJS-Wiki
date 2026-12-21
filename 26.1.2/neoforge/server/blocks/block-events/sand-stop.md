---
title: Detect sand landing
topic_id: core.server.sand-stop
kind: guide
folders:
  - server_scripts
examples:
  - core.server.sand-stop.example
section: Server scripts
related:
  - core.server.detector-off
  - core.server.detector-on
  - core.server.sand-start
  - core.server.farmland-trampled
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`BlockEvents.stoppedFalling(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:sand'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `BlockEvents.stoppedFalling` fires. |

The example reads `event.block` from the callback parameter.

## Example

```javascript
// Handle BlockEvents.stoppedFalling with the callback below.
// Filter, event handler.
BlockEvents.stoppedFalling('minecraft:sand', event => {
	console.info(
		'stoppedFalling ' +
			event.block.id +
			' landed at speed ' +
			event.fallSpeed +
			' replacing ' +
			event.replacedBlock.id +
			' entity=' +
			event.entity.type
	)
})
```

## What it does

Logs the landing block, speed, replaced block and falling entity type. The sand landed in air above a solid block.
