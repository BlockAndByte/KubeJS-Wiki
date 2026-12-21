---
title: "Refresh cached item lists"
topic_id: core.server.refresh-stack-lists
kind: guide
folders:
  - server_scripts
examples:
  - core.server.refresh-stack-lists.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/refresh-stack-lists.js`

## Syntax

`S.clearAllCaches()` clears cached item listings. The next lookup rebuilds them.

## Example

```javascript
// Refresh cached item lists.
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
	// Refresh cached item lists.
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
				// Refresh cached item lists.
				S.getRawItem(null, '') === Item.of('minecraft:air').item,
				// Refresh cached item lists.
				S.getRawItem(null, raw) === raw
			].join('/')
	)
})
```

## What it does

`ItemStackJS.clearAllCaches()` rebuilt the type list and stack list on the next access. Each list kept its size. `getTypeToStacks()` still returned the same map, so do not rely on this call to replace that map.
