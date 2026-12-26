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

`kubejs/server_scripts/remove-item-tags.js`

Use a disposable world. The shared example removes carrots from all item tags and clears two example tags.

## Syntax

`event.removeAllTagsFrom(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:carrot'` | Item or stack to use. |

`event.removeAllTagsFrom(item)` removes one item from every matching tag.

## Example

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Remove an item from all item tags.
	event.add('kubejs:food', ['minecraft:apple', 'minecraft:carrot'])
	// Remove an item from all item tags.
	event.add('kubejs:nested', '#kubejs:food')
	// Resolve the nested food entries.
	const ids = event.get('kubejs:nested').getObjectIds()
	if (event.getElementIds().size() > 0) {
		console.info(
			'nested ' +
				[
					ids.size(),
					ids.contains(Utils.id('minecraft:carrot')),
					// Check the registry for the stick identifier.
					event.getElementIds().contains(Utils.id('minecraft:stick'))
				].join('/')
		)
	}
	// Remove the carrot from every item tag.
	event.removeAllTagsFrom('minecraft:carrot')
	// Remove an item from all item tags.
	event.add('kubejs:first', 'minecraft:stick')
	// Empty the first tag by ID.
	event.removeAll('kubejs:first')
	// Clear the second tag through its wrapper.
	event.get('kubejs:second').add('minecraft:apple').removeAll()
})
```

## What it does

Calling `event.removeAllTagsFrom('minecraft:carrot')` removed carrots from the food tag and its nested reference. Apples remained. This call applies across item tags, so check recipes that use those tags.
