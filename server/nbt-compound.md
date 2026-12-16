---
layout: wiki
title: "Build a compound tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the compound tag result in tag.
	const tag = NBT.compoundTag({ item: 'minecraft:diamond_hoe', damage: 4 })
	console.info(
		'nbt-compound ' +
			(NBT.isTagCompound(tag) +
				' / ' +
				NBT.isTagCollection(tag) +
				' / ' +
				NBT.toJson(tag) +
				' / ' +
				NBT.compoundTag().isEmpty())
	)
})
```

## What it does

Builds a compound, checks its tag type and converts it to JSON. The last check confirms that the no-argument form creates an empty compound.
