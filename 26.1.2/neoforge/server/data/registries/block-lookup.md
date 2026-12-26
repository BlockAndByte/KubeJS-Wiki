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
  - core.server.reg-values
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Block.getTaggedIds(tagId).size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'minecraft:planks'` | Tag whose entries should be returned. |

`Block.typeList` lists block types. `Block.allBlockStates` counts each state separately. `Block.getTaggedIds(tagId)` narrows the lookup to one tag.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the ID of the stone block.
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
