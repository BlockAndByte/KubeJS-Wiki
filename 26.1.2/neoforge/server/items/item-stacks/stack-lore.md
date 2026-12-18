---
title: Add item lore
topic_id: core.server.stack-lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-lore.example
section: Server scripts
related:
  - core.server.stack-enchant
  - core.server.stack-lookup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe').withLore(['Line one', 'Line two'])
	console.info('lore ' + hoe.toItemString())
})
```

## What it does

The serialized hoe contained both lines in order.
