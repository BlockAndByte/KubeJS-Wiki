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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/raw-item-lookup.js`

```javascript
// Resolve a raw item.
ServerEvents.loaded(event => {
	const S = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	const types = S.getTypeList()
	const all = S.getList()
	const map = S.getTypeToStacks()
	const hoe = Item.of('minecraft:diamond_hoe')
	// Resolve a raw item.
	const raw = S.getRawItem(null, 'minecraft:diamond_hoe')
	S.clearAllCaches()
	console.info(
		'CORE1201 refresh ' +
			[
				types !== S.getTypeList(),
				all !== S.getList(),
				map === S.getTypeToStacks(),
				types.size() === S.getTypeList().size(),
				all.size() === S.getList().size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 raw ' +
			[
				raw === hoe.item,
				// Resolve a raw item.
				S.getRawItem(null, '') === Item.of('minecraft:air').item,
				// Resolve a raw item.
				S.getRawItem(null, raw) === raw
			].join('/') +
			' END'
	)
})
```

## What it does

`ItemStackJS.getRawItem(null, "minecraft:diamond_hoe")` returned the item behind a diamond hoe stack. Supplying that item directly preserved it. An empty string resolved to air.
