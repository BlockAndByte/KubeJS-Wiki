---
title: Find a block by its entity
topic_id: core.server.level-barrel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-barrel.example
section: Server scripts
related:
  - core.server.world-barrel
  - core.server.world-entity-data
  - core.startup.register-block-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Get the level containing the block.
	const level = block.level
	console.info(
		'level-barrel ' +
			[
				level['getBlock(net.minecraft.world.level.block.entity.BlockEntity)'](
					block.entity
				).id,
				level.dimension
			].join(' / ')
	)
})
```

## What it does

The lookup returned a barrel in the Overworld. The bracketed method signature selects the block-entity overload explicitly.

## Issues

> Calling `level.getBlock(block.getEntity())` directly was ambiguous in this build. Selecting the overload by its Java signature worked.
