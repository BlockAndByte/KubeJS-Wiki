---
title: Set item damage
topic_id: core.server.stack-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-damage.example
section: Server scripts
related:
  - core.server.stack-entity-data
  - core.server.stack-rocket
  - core.server.stack-set-lore
  - core.server.stack-rarity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
	console.info('damage ' + hoe.toItemString())
})
```

## What it does

The resulting hoe had seven damage points.
