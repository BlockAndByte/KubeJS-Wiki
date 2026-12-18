---
title: Set count and components together
topic_id: core.server.stack-components
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-components.example
section: Server scripts
related:
  - core.server.stack-head-url
  - core.server.stack-base-color
  - core.server.stack-entity-data
  - core.server.stack-rocket
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe', 1, { 'minecraft:damage': 8 })
	console.info('damage_count ' + hoe.toItemString())
})
```

## What it does

The second argument sets the count to one. The third applies eight damage points.
