---
title: "Distinguish a compound from a collection"
topic_id: core.server.nbt-collection
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-collection.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/nbt-collection.js`

## Syntax

`NBT.isTagCollection(value)` checks for a collection. Use `NBT.isTagCompound` for a compound.

## Example

```javascript
// Distinguish a compound from a collection.
ServerEvents.loaded(event => {
	// Convert the object to a compound.
	const obj = NBT.toTagCompound({ name: 'oak', amount: 3 })
	// Build a collection from two strings.
	const list = NBT.toTagCollection(['a', 'b'])
	// Wrap the string as a tag.
	const primitive = NBT.toTag('oak')
	// Convert the compound to JSON.
	const json = NBT.toJson(obj)
	// Load the identifier helpers.
	const ID = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Load the string codec.
	const codec = Java.loadClass('com.mojang.serialization.Codec')
	// Parse the same text as JSON.
	const raw = JsonIO.parseRaw('"oak"')
	console.info(
		'compound ' +
			[
				NBT.isTagCompound(obj),
				NBT.isTagCollection(list),
				NBT.isTagCollection(obj),
				NBT.fromTag(primitive),
				NBT.accessTagMap(obj).size()
			].join('/')
	)
	console.info(
		'data ' +
			[json.get('name').asString, json.get('amount').asInt, list.size()].join('/')
	)
	console.info(
		'identity ' +
			[
				JsonIO.getJsonHashBytes(raw).length > 0,
				JsonIO.getJsonHashString(raw) === ID.getUniqueId(raw),
				// Distinguish a compound from a collection.
				ID.getUniqueId('oak', codec.STRING) === ID.getUniqueId(raw)
			].join('/')
	)
})
```

## What it does

`NBT.isTagCompound()` recognized a compound. Calling `NBT.isTagCollection()` returned false for the compound and true for the two-entry collection from `NBT.toTagCollection(['a', 'b'])`.
