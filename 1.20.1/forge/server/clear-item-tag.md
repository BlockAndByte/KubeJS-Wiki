---
title: "Clear an item tag"
topic_id: core.server.clear-item-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-item-tag.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/clear-item-tag.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Clear an item tag.
	event.add('kubejs:food', ['minecraft:apple', 'minecraft:carrot'])
	// Clear an item tag.
	event.add('kubejs:nested', '#kubejs:food')
	const ids = event.get('kubejs:nested').getObjectIds()
	if (event.getElementIds().size() > 0) {
		console.info(
			'nested ' +
				[
					ids.size(),
					ids.contains(Utils.id('minecraft:carrot')),
					event.getElementIds().contains(Utils.id('minecraft:stick'))
				].join('/')
		)
	}
	event.removeAllTagsFrom('minecraft:carrot')
	// Clear an item tag.
	event.add('kubejs:first', 'minecraft:stick')
	event.removeAll('kubejs:first')
	event.get('kubejs:second').add('minecraft:apple').removeAll()
})
```

## What it does

Both `event.removeAll('kubejs:first')` and `event.get('kubejs:second').removeAll()` cleared their respective tags. The former members no longer matched either tag after loading.
