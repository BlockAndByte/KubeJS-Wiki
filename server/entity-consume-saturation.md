---
layout: wiki
title: "Read an apple\u2019s saturation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:apple').get('minecraft:food')
	console.info('entity-consume-saturation ' + food.saturation())
})
```

## What it does

The food component reports a saturation value of about 2.4. The server log prints the full floating-point value.
