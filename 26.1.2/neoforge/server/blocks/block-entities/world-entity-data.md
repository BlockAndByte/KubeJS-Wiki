---
title: Read back barrel data
topic_id: core.server.world-entity-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-entity-data.example
section: Server scripts
related:
  - core.server.world-barrel
  - core.startup.register-block-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the entity data result in tag.
	const tag = block.entityData
	// Store the string or result in before.
	// Key, fallback.
	const before = tag.getStringOr('CustomName', 'unnamed')
	block.mergeEntityData({ CustomName: 'Pantry' })
	// Store the string or result in changed.
	// Key, fallback.
	const changed = block.entityData.getStringOr('CustomName', 'unnamed')
	block.entityData = tag
	console.info(
		'world-entity-data ' +
			(before +
				' / ' +
				changed +
				' / ' +
				// Key, fallback.
				block.entityData.getStringOr('CustomName', 'unnamed'))
	)
})
```

## What it does

On an unnamed test barrel, merging a custom name returned **Pantry**. Writing the saved data back restored the unnamed state. Use a spare empty barrel to try this.
