---
title: Build a list tag
topic_id: core.server.nbt-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-list.example
section: Server scripts
related:
  - core.server.nbt-compound
  - core.server.nbt-convert
  - core.server.nbt-decimals
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`NBT.listTag(values)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `values` | `['diamond', 'stick']` | Values to store in the list tag. |

`NBT.listTag().size()`

`NBT.listTag(values)` keeps the supplied strings in order. Use `NBT.listTag()` to start empty.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the list tag result in list.
	const list = NBT.listTag(['diamond', 'stick'])
	console.info(
		'nbt-list ' +
			(NBT.isTagCollection(list) +
				' / ' +
				NBT.isTagCompound(list) +
				' / ' +
				NBT.toJson(list) +
				' / ' +
				NBT.listTag().size())
	)
})
```

## What it does

The two strings stayed in order and the empty list had length zero.

## Issues

> Numeric arrays are separate NBT types. `NBT.byteArrayTag`, `NBT.intArrayTag`, `NBT.longArrayTag` and their aliases `ba`, `ia`, `la` each raised a `ClassCastException` with `[1, 2]` in this build. Use a list only if the receiving code accepts a list.
