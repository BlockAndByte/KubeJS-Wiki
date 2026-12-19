---
title: "Remove an item from all item tags"
topic_id: core.server.remove-item-tags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-item-tags.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/remove-item-tags.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Remove an item from all item tags.
	event.add('kubejs:food', ['minecraft:apple', 'minecraft:carrot'])
	// Remove an item from all item tags.
	event.add('kubejs:nested', '#kubejs:food')
	const ids = event.get('kubejs:nested').getObjectIds()
	if (event.getElementIds().size() > 0) {
		console.info(
			'CORE1201 nested ' +
				[
					ids.size(),
					ids.contains(Utils.id('minecraft:carrot')),
					event.getElementIds().contains(Utils.id('minecraft:stick'))
				].join('/') +
				' END'
		)
	}
	event.removeAllTagsFrom('minecraft:carrot')
	// Remove an item from all item tags.
	event.add('kubejs:first', 'minecraft:stick')
	event.removeAll('kubejs:first')
	event.get('kubejs:second').add('minecraft:apple').removeAll()
})
```

## What it does

Calling `event.removeAllTagsFrom('minecraft:carrot')` removed carrots from the food tag and its nested reference. Apples remained. This call applies across item tags, so check recipes that use those tags.
