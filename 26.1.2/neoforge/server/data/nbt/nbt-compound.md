---
title: Build a compound tag
topic_id: core.server.nbt-compound
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-compound.example
section: Server scripts
related:
  - core.server.nbt-list
  - core.server.nbt-convert
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`NBT.compoundTag(fields)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fields` | `{ item: 'minecraft:diamond_hoe', damage: 4 }` | Fields to merge into the existing data. |

`NBT.compoundTag()`

`NBT.compoundTag(fields)` creates a tag with named fields. Omit the argument for an empty compound.

## Example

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
				NBT.compoundTag().empty)
	)
})
```

## What it does

Builds a compound, checks its tag type and converts it to JSON. The last check confirms that the no-argument form creates an empty compound.
