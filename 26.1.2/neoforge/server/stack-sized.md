---
title: Create a sized ingredient
topic_id: core.server.stack-sized
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-sized.example
section: Server scripts
related:
  - core.server.stack-head-hash
  - core.server.stack-head
  - core.server.stack-amount
  - core.server.stack-dye
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in sticks.
	const sticks = Ingredient.of('minecraft:stick', 3)
	console.info(
		'sized ' + sticks.count() + ' ' + sticks.ingredient().test(Item.of('minecraft:stick'))
	)
})
```

## What it does

The required count was three. The underlying ingredient accepted a stick.
