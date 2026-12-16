---
layout: wiki
title: "Read the honey bottle use animation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:honey_bottle')
	console.info('entity-consume-bottle ' + stack.getUseAnimation().toString())
})
```

## What it does

The stack reports the `DRINK` animation type. This reads the value on the server.
