---
title: "Convert a compound to JSON"
topic_id: core.server.nbt-to-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-to-json.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/nbt-to-json.js`

## Syntax

`NBT.toJson(compound)` converts the object to JSON while preserving the string and integer fields here.

## Example

```javascript
// Convert a compound to JSON.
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
				// Convert a compound to JSON.
				ID.getUniqueId('oak', codec.STRING) === ID.getUniqueId(raw)
			].join('/')
	)
})
```

## What it does

Passing `NBT.toTagCompound({name: 'oak', amount: 3})` into `NBT.toJson()` produced a JSON object with both fields intact.
