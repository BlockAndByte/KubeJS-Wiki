---
layout: wiki
title: "Read the always-edible flag on an apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:apple').get('minecraft:food')
	console.info('entity-consume-plainfull ' + food.canAlwaysEat())
})
```

## What it does

An apple’s food component returns `false` from `canAlwaysEat()`.
