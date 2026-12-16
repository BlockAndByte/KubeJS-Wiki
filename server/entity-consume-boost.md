---
layout: wiki
title: "Count effects after a golden apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:golden_apple')
	// Store the overworld result in left.
	const left = stack.finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-boost ' + mob.getActiveEffects().size())
})
```

## What it does

Directly finishes using a golden apple on an unspawned chicken. It has two active effects immediately afterward.
