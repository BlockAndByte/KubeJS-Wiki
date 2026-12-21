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

`kubejs/server_scripts/nbt-tag-collection.js`

## Syntax

`NBT.toTagCollection(value)` converts the saved list into a collection for indexed access.

## Example

```javascript
// Read a list from a copied compound.
ServerEvents.loaded(event => {
	// Prepare a compound containing two directions.
	const tag = NBT.compoundTag({ name: 'apple', values: ['east', 'west'] })
	// Copy it before reading the fields.
	const data = tag.copy()
	// Collect the quoted string.
	const sb = new (Java.loadClass('java.lang.StringBuilder'))()
	// Read a list from a copied compound.
	NBT.quoteAndEscapeForJS(sb, 'a"b')
	// Read the directions as a collection.
	const list = NBT.toTagCollection(data.get('values'))
	console.info(
		'list ' +
			[data.getString('name'), list.size(), list.get(1).asString].join('/')
	)
	console.info(
		'types ' +
			[
				NBT.convertType(data.getType()) == NBT.COMPOUND_TYPE,
				NBT.convertType(list.getType()) == NBT.LIST_TYPE
			].join('/')
	)
	console.info('escape ' + [sb.toString()].join('/'))
})
```

## What it does

`NBT.toTagCollection(data.get("values"))` preserved the two strings and their order after a compound copy. `NBT.convertType` mapped the compound and list types to `NBT.COMPOUND_TYPE` and `NBT.LIST_TYPE`.
