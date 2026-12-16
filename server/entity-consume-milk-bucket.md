---
layout: wiki
title: "Milk bucket leaves an empty bucket"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:milk_bucket')
	// Store the overworld result in left.
	const left = stack.finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-milk-bucket ' + (left.isEmpty() ? 'empty' : left.getId()))
})
```

## What it does

Finishes using one item on an unspawned chicken. The returned stack contains `minecraft:bucket`. This direct call skips the normal use delay.
