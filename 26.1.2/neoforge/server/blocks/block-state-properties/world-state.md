---
title: Read a log axis
topic_id: core.server.world-state
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-state.example
section: Server scripts
related:
  - core.server.list-block-states
  - core.server.guide-light-glowstone-emission
  - core.server.block-facing
  - core.server.guide-light-stone-dampening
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
		'world-state ' +
			(block.blockState +
				' / ' +
				block.properties.get('axis') +
				' / ' +
				block.toBlockStateString() +
				' / ' +
				block.item.id)
	)
})
```

## What it does

A vertical oak log reported axis `y`. Its state string included the axis. Its item ID was `minecraft:oak_log`.
