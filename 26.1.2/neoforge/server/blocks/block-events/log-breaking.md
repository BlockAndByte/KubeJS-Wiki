---
title: Log a broken block
topic_id: core.server.log-breaking
kind: guide
folders:
  - server_scripts
examples:
  - core.server.log-breaking.example
section: Server scripts
related:
  - core.server.farmland-trampled
  - core.server.handle-main-hand-block-click
  - core.server.random-block-tick
  - core.server.log-placement
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`BlockEvents.broken(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cobblestone'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `BlockEvents.broken` fires. |

The example reads `event.block` from the callback parameter.

## Example

```javascript
// Handle BlockEvents.broken with the callback below.
// Filter, event handler.
BlockEvents.broken('minecraft:cobblestone', event => {
	console.info(
		'broken ' + event.block.id + ' broken by ' + event.entity.name.string
	)
})
```

## What it does

Prints the broken cobblestone and the name of the player who broke it.
