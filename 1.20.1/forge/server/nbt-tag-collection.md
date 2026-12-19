---
title: "Read a list from a copied compound"
topic_id: core.server.nbt-tag-collection
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-tag-collection.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/nbt-tag-collection.js`

```javascript
// Read a list from a copied compound.
ServerEvents.loaded(event => {
	const tag = NBT.compoundTag({ name: 'apple', values: ['east', 'west'] })
	const data = tag.copy()
	const sb = new (Java.loadClass('java.lang.StringBuilder'))()
	// Read a list from a copied compound.
	NBT.quoteAndEscapeForJS(sb, 'a"b')
	const list = NBT.toTagCollection(data.get('values'))
	console.info(
		'CORE1201 list ' +
			[data.getString('name'), list.size(), list.get(1).asString].join('/') +
			' END'
	)
	console.info(
		'CORE1201 types ' +
			[
				NBT.convertType(data.getType()) == NBT.COMPOUND_TYPE,
				NBT.convertType(list.getType()) == NBT.LIST_TYPE
			].join('/') +
			' END'
	)
	console.info('CORE1201 escape ' + [sb.toString()].join('/') + ' END')
})
```

## What it does

`NBT.toTagCollection(data.get("values"))` preserved the two strings and their order after a compound copy. `NBT.convertType` mapped the compound and list types to `NBT.COMPOUND_TYPE` and `NBT.LIST_TYPE`.
