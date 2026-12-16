---
layout: wiki
title: "Store entity data in a bucket"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:cod_bucket', { 'minecraft:bucket_entity_data': { Age: 1 } })
	console.info(
		'Store entity data in a bucket = ' + (stack.get('minecraft:bucket_entity_data') != null)
	)
})
```

## What it does

Supplies an Age field in a cod bucket’s entity data. The getter confirms component presence only.
