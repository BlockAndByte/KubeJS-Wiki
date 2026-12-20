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

```javascript
// Refresh cached item lists.
ServerEvents.loaded(event => {
	const S = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	const types = S.getTypeList()
	const all = S.getList()
	const map = S.getTypeToStacks()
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
