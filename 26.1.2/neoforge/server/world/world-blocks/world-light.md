---
title: Read light and sky access
topic_id: core.server.world-light
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-light.example
section: Server scripts
related:
  - core.server.world-drops
  - core.server.world-dimension
  - core.server.world-replace
  - core.server.world-filter
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

Compare `skyLight` and `blockLight` at the clicked position. The two sky checks return booleans.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.canSeeSkyFromBelowWater()`

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-light ' +
			(block.light +
				' / ' +
				block.skyLight +
				' / ' +
				block.blockLight +
				' / ' +
				block.canSeeSky +
				' / ' +
				block.canSeeSkyFromBelowWater())
	)
})
```

## What it does

Reads combined, sky and block light, followed by two sky visibility checks. An exposed test log gave 15, 15, 0 and two true results.
