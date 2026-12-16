---
layout: wiki
title: "Check two lore arrays"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe').withLore(['Plain'], ['Styled'])
	console.info('styled ' + hoe.toItemString())
})
```

## What it does

Only `Plain` appeared in the serialized lore. Use [one array](stack-lore.md) to keep both lines.
