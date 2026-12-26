---
title: Remove one entry from a tag
topic_id: core.server.guide-collections-clear-remove
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-clear-remove.example
section: Server scripts
related:
  - core.server.guide-collections-clear-wrapper
  - core.server.remove-item-tag-entry
  - core.server.guide-collections-clear-replace
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`tag.remove(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:stick'` | Identifier of the item to remove. |

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`tag.remove(itemId)` removes the specific stick added earlier. Check the final tag after loading.

## Example

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Tag ID, entries to add.
	const tag = event.add('kubejs:example_tag_remove', 'minecraft:stick')
	tag.remove('minecraft:stick')
	tag.add('minecraft:diamond')
	console.info('Remove one entry from a tag (clear remove) = ' + tag.id().toString())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stick = Item.of('minecraft:stick')
	// Create the item stack used below.
	const diamond = Item.of('minecraft:diamond')
	console.info(
		'Remove one entry from a tag (retained remove) = ' +
			(stick.hasTag('kubejs:example_tag_remove') +
				' / ' +
				diamond.hasTag('kubejs:example_tag_remove'))
	)
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Only the diamond remains (`false / true`).
