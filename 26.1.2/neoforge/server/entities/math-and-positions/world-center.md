---
title: Locate the center of a block
topic_id: core.server.world-center
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-center.example
section: Server scripts
related:
  - core.server.math-lerp
  - core.server.math-limit
  - core.server.world-offset
  - core.server.math-direction-yaw
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

Subtract `x`, `y` and `z` from the corresponding `centerX`, `centerY` and `centerZ` values.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-center ' +
			(block.centerX -
				block.x +
				' / ' +
				(block.centerY - block.y) +
				' / ' +
				(block.centerZ - block.z) +
				' / ' +
				(block.pos.x === block.x))
	)
})
```

## What it does

Right-click an oak log. Each center coordinate is half a block above the corresponding integer coordinate. The position and block report the same X value.
