---
layout: wiki
title: "Inspect a barrel block entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	console.info(
		'world-barrel ' +
			(block.getEntityId() +
				' / ' +
				Block.entity('minecraft:barrel').check(block) +
				' / ' +
				block.getEntityData().getStringOr('id', 'unset') +
				' / ' +
				(block.getEntity() != null))
	)
})
```

## What it does

The barrel ID and entity predicate matched and the block entity existed. The `id` field in the returned data was absent, so the fallback printed `unset`.
