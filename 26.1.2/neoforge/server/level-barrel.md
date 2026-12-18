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
  - core.server.level-create-reason
  - core.server.level-drop-at
  - core.server.level-nearby
  - core.server.level-rocket
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Store the level result in level.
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
