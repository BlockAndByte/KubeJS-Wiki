---
title: Call removeAll on a tag wrapper
topic_id: core.server.guide-collections-clear-wrapper
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-clear-wrapper.example
section: Server scripts
related:
  - core.server.add-item-tag-entries
  - core.server.guide-collections-clear-event
  - core.server.remove-item-tag-entry
  - core.server.guide-collections-clear-remove
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Tag ID, entries to add.
	const tag = event.add('kubejs:example_clear_wrapper', 'minecraft:stick')
	tag.removeAll()
	tag.add('minecraft:diamond')
	console.info('Call removeAll on a tag wrapper (clear wrapper) = ' + tag.id().toString())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stick = Item.of('minecraft:stick')
	// Create the item stack used below.
	const diamond = Item.of('minecraft:diamond')
	console.info(
		'Call removeAll on a tag wrapper (retained wrapper) = ' +
			(stick.hasTag('kubejs:example_clear_wrapper') +
				' / ' +
				diamond.hasTag('kubejs:example_clear_wrapper'))
	)
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Both items remain (`true / true`). To undo an addition made earlier in this callback, [remove the specific entry](guide-collections-clear-remove.md).
