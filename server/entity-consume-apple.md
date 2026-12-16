---
layout: wiki
title: "Apple leaves nothing behind"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:apple')
	// Store the overworld result in left.
	const left = stack.finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-apple ' + (left.isEmpty() ? 'empty' : left.getId()))
})
```

## What it does

Finishes using one item on an unspawned chicken. The returned stack is empty. This direct call skips the normal use delay.
