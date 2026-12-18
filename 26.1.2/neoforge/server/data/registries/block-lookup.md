---
title: Look up a registered block
topic_id: core.server.block-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-lookup.example
section: Server scripts
related:
  - core.server.reg-key
  - core.server.guide-access-cache
  - core.server.guide-access-lookup
  - core.server.reg-values
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the block result in id.
	const id = Block.getId(Block.getBlock('minecraft:stone'))
	console.info(
		'block-lookup ' +
			(id +
				' ' +
				Block.typeList.size() +
				' ' +
				Block.allBlockStates.size() +
				' ' +
				Block.getTaggedIds('minecraft:planks').size())
	)
})
```

## What it does

Reads stone’s ID and counts block types, block states and entries in the planks tag. Counts vary by pack.
