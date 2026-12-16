---
layout: wiki
title: "Read an apple\u2019s nutrition"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:apple').get('minecraft:food')
	console.info('entity-consume-nutrition ' + food.nutrition())
})
```

## What it does

The apple’s `minecraft:food` component reports a nutrition value of `4`.
