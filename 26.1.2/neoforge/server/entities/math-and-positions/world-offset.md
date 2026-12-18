---
title: Offset a block position
topic_id: core.server.world-offset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-offset.example
section: Server scripts
related:
  - core.server.math-limit
  - core.server.world-center
  - core.server.math-direction-yaw
  - core.server.math-direction-pitch
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the offset result in a.
	const a = block.offset('up')
	// Direction, distance.
	const b = block.offset('up', 3)
	// Offset, Y offset, Z offset.
	const c = block.offset(4, 0, 0)
	console.info(
		'world-offset ' +
			(a.y - block.y + ' / ' + (b.y - block.y) + ' / ' + (c.x - block.x))
	)
})
```

## What it does

The direction-only form moves one block up. Passing a distance moves three blocks up. The coordinate form moves four blocks east.
