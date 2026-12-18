---
layout: wiki
title: "Change how many souls a collector receives"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Give three souls for a pig and none for a cow. Leave other entities unchanged.

```javascript
// Choose a soul count by entity type.
OritechEvents.soulCollection(event => {
	// A source entity is not guaranteed.
	const entity = event.entity
	if (!entity) return
	if (entity.type === 'minecraft:cow') {
		// Cancel before assigning any extra souls.
		event.cancel()
		return
	}
	if (entity.type === 'minecraft:pig') {
		// Set the total to three souls.
		event.soulValue = 3
	}
})
```

## What it does

The Arcane Catalyst death listener received three souls for a pig, none for a cow and one for a sheep. Setting zero or a negative value alone still gave one soul. Setting three and cancelling in the same callback still gave two. Keep cancellation separate from the increase.
