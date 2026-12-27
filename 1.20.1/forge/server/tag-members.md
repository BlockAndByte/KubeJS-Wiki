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

Use a disposable world. The shared example removes carrots from all item tags and clears two example tags.

## Syntax

`event.get(tagId).getObjectIds()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'kubejs:nested'` | Tag whose contents should be read. |

`event.get(tagId).add(value).removeAll()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'kubejs:second'` | Tag whose contents should be read. |
| `value` | `'minecraft:apple'` | Entry to add to the current collection. |

`event.get(tagId).getObjectIds()` resolves nested entries to item identifiers.

## Example

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Read nested item tag members.
	event.add('kubejs:food', ['minecraft:apple', 'minecraft:carrot'])
	// Read nested item tag members.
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
	// Read nested item tag members.
	event.add('kubejs:first', 'minecraft:stick')
	// Empty the first tag by ID.
	event.removeAll('kubejs:first')
	// Clear the second tag through its wrapper.
	event.get('kubejs:second').add('minecraft:apple').removeAll()
})
```

## What it does

Calling `event.get('kubejs:nested').getObjectIds()` resolved both items from the nested food tag. The item registry IDs from `event.getElementIds()` also included sticks. A tag wrapper for axes printed both the item registry and the tag ID as `<minecraft:item / #minecraft:axes>`.

## Related tasks

- [Check when membership is available](tag-read-phases.md)
- [Clear a single tag](clear-item-tag.md)
- [Remove one item from all tags](remove-item-tags.md)
