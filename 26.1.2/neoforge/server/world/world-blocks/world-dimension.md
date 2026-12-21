---
title: Read a block dimension and biome
topic_id: core.server.world-dimension
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-dimension.example
section: Server scripts
related:
  - core.server.world-neighbors
  - core.server.world-drops
  - core.server.world-light
  - core.server.world-replace
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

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
		'world-dimension ' +
			(block.dimension +
				' / ' +
				block.dimensionKey +
				' / ' +
				block.biomeId +
				' / ' +
				block.level.dimension)
	)
})
```

## What it does

Reads the clicked log’s dimension ID, dimension key and biome, then checks the level’s dimension. Both dimension IDs matched in the Overworld.
