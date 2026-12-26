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

Use a disposable world. The shared example removes carrots from all item tags and clears two example tags.

## Syntax

`event.removeAll(tagId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'kubejs:first'` | Tag whose entries should be cleared. |

`event.get(key).add(value).removeAll()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'kubejs:second'` | Selects the entry to read. |
| `value` | `'minecraft:apple'` | Entry to add to the current collection. |

`event.removeAll(tagId)` clears one tag. The example also calls `removeAll()` directly on a tag wrapper.

## Example

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Clear an item tag.
	event.add('kubejs:food', ['minecraft:apple', 'minecraft:carrot'])
	// Clear an item tag.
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
	// Clear an item tag.
	event.add('kubejs:first', 'minecraft:stick')
	// Empty the first tag by ID.
	event.removeAll('kubejs:first')
	// Clear the second tag through its wrapper.
	event.get('kubejs:second').add('minecraft:apple').removeAll()
})
```

## What it does

Both `event.removeAll('kubejs:first')` and `event.get('kubejs:second').removeAll()` cleared their respective tags. The former members no longer matched either tag after loading.
