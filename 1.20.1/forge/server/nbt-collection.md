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

```javascript
// Distinguish a compound from a collection.
ServerEvents.loaded(event => {
	const obj = NBT.toTagCompound({ name: 'oak', amount: 3 })
	const list = NBT.toTagCollection(['a', 'b'])
	const primitive = NBT.toTag('oak')
	const json = NBT.toJson(obj)
	const ID = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const codec = Java.loadClass('com.mojang.serialization.Codec')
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
