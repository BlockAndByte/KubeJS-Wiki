---
layout: wiki
title: "Read back barrel data"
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
	// Store the entity data result in tag.
	const tag = block.getEntityData()
	// Store the string or result in before.
	const before = tag.getStringOr('CustomName', 'unnamed')
	block.mergeEntityData({ CustomName: 'Pantry' })
	// Store the string or result in changed.
	const changed = block.getEntityData().getStringOr('CustomName', 'unnamed')
	block.setEntityData(tag)
	console.info(
		'world-entity-data ' +
			(before +
				' / ' +
				changed +
				' / ' +
				block.getEntityData().getStringOr('CustomName', 'unnamed'))
	)
})
```

## What it does

On an unnamed test barrel, merging a custom name returned **Pantry**. Writing the saved data back restored the unnamed state. Use a spare empty barrel to try this.
