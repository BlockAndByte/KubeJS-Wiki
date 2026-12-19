---
title: "Restore an item attribute map"
topic_id: core.server.attribute-map-restore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-restore.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/attribute-map-restore.js`

```javascript
// Restore an item attribute map.
ServerEvents.loaded(event => {
	function check(id) {
		const item = Item.of('minecraft:' + id).item
		const original = item.kjs$getAttributeMap()
		const count = original.size()
		const map = item.kjs$getMutableAttributeMap()
		const first = map.entries().iterator().next()
		try {
			// Restore an item attribute map.
			map.remove(first.getKey(), first.getValue())
			return [count, item.kjs$getAttributeMap().size(), original.size()].join(':')
		} finally {
			item.kjs$setAttributeMap(original)
			if (item.kjs$getAttributeMap().size() !== count) throw new Error('restore failed')
		}
	}
	console.info(
		'CORE1201 map ' +
			[
				check('diamond_hoe'),
				check('diamond_sword'),
				check('diamond_chestplate'),
				check('trident')
			].join('/') +
			' END'
	)
})
```

## What it does

Save the original map before requesting a mutable one. Calling `item.kjs$setAttributeMap(original)` in a finally block restored both entries on all four tested items.
