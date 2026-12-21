---
title: Replace a gold block with an oak log
topic_id: core.server.world-replace
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-replace.example
section: Server scripts
related:
  - core.server.world-dimension
  - core.server.world-light
  - core.server.world-filter
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

**This replaces the gold block you right-click.** Read the result in the server log.

## Syntax

`block.set(id, properties, flags)` changes the clicked position. Supply just the ID for stone. The two log changes demonstrate the forms with and without explicit update flags.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:gold_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.getBlock(pos)` Read the block ID after placing stone.

## Example

```javascript
// Match minecraft:gold_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:gold_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Read the block position.
	const pos = block.pos
	// Get the level containing the block.
	const level = block.level
	block.set('minecraft:stone')
	// Read the block ID after placing stone.
	const first = level.getBlock(pos).id
	// Block, properties, update flags.
	block.set('minecraft:oak_log', { axis: 'x' }, 3)
	// Read the axis before changing it again.
	const second = level.getBlock(pos).properties.get('axis')
	// Block ID, state properties.
	block.set('minecraft:oak_log', { axis: 'z' })
	console.info(
		'world-replace ' +
			(first + ' / ' + second + ' / ' + level.getBlock(pos).toBlockStateString())
	)
})
```

## What it does

Right-clicking **replaces the gold block**. The example first sets stone, then an X-axis log with flag 3, and finally a Z-axis log. Use a disposable block.
