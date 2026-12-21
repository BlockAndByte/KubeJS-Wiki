---
title: Test block predicates
topic_id: core.server.world-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-filter.example
section: Server scripts
related:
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
		'world-filter ' +
			(Block.id('minecraft:oak_log').check(block) +
				' / ' +
				// ID, properties.
				Block.id('minecraft:oak_log', { axis: 'x' }).check(block) +
				' / ' +
				Block.custom(b => b.id === 'minecraft:oak_log').check(block))
	)
})
```

## What it does

The ID and custom predicates matched a vertical oak log. The predicate requiring the X axis rejected it.
