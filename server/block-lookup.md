---
layout: wiki
title: "Look up a registered block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the block result in id.
	const id = Block.getId(Block.getBlock('minecraft:stone'))
	console.info(
		'block-lookup ' +
			(id +
				' ' +
				Block.getTypeList().size() +
				' ' +
				Block.getAllBlockStates().size() +
				' ' +
				Block.getTaggedIds('minecraft:planks').size())
	)
})
```

## What it does

Reads stone’s ID and counts block types, block states and entries in the planks tag. Counts vary by pack.
