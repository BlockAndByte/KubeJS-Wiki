---
layout: wiki
title: "Add a block interaction range to cows"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use EntityJS to attach a vanilla attribute to cows at startup.

```javascript
// Modify existing entity attributes
EntityJSEvents.attributes(event => {
	// Look up the vanilla cow type
	const types = Java.loadClass('net.minecraft.world.entity.EntityType')
	// Give cows a base block interaction range of 6.5
	event.modify(types.COW, attributes => {
		attributes.add('minecraft:block_interaction_range', 6.5)
	})
})
```

## What it does

Cows receive the attribute with a base value of `6.5`. A range attribute alone does not teach a cow to interact with blocks.
