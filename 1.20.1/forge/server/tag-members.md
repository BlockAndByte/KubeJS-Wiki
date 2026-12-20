---
title: "Read nested item tag members"
topic_id: core.server.tag-members
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-members.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/tag-members.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Read nested item tag members.
	event.add('kubejs:food', ['minecraft:apple', 'minecraft:carrot'])
	// Read nested item tag members.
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
	// Read nested item tag members.
	event.add('kubejs:first', 'minecraft:stick')
	event.removeAll('kubejs:first')
	event.get('kubejs:second').add('minecraft:apple').removeAll()
})
```

## What it does

Calling `event.get('kubejs:nested').getObjectIds()` resolved both items from the nested food tag. The item registry IDs from `event.getElementIds()` also included sticks. A tag wrapper for axes printed both the item registry and the tag ID as `<minecraft:item / #minecraft:axes>`.
