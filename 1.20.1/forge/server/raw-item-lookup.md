---
title: "Resolve a raw item"
topic_id: core.server.raw-item-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.raw-item-lookup.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/raw-item-lookup.js`

## Syntax

`S.getRawItem(null, id)` looks up the underlying item. The example also clears the stack helper caches.

## Example

```javascript
// Resolve a raw item.
ServerEvents.loaded(event => {
	// Load the item stack helpers.
	const S = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	// Read cached item types.
	const types = S.getTypeList()
	// Read cached stacks.
	const all = S.getList()
	// Read the type mapping.
	const map = S.getTypeToStacks()
	// Prepare a hoe to compare.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Resolve a raw item.
	const raw = S.getRawItem(null, 'minecraft:diamond_hoe')
	S.clearAllCaches()
	console.info(
		'refresh ' +
			[
				types !== S.getTypeList(),
				all !== S.getList(),
				map === S.getTypeToStacks(),
				types.size() === S.getTypeList().size(),
				all.size() === S.getList().size()
			].join('/')
	)
	console.info(
		'raw ' +
			[
				raw === hoe.item,
				// Resolve a raw item.
				S.getRawItem(null, '') === Item.of('minecraft:air').item,
				// Resolve a raw item.
				S.getRawItem(null, raw) === raw
			].join('/')
	)
})
```

## What it does

`ItemStackJS.getRawItem(null, "minecraft:diamond_hoe")` returned the item behind a diamond hoe stack. Supplying that item directly preserved it. An empty string resolved to air.
