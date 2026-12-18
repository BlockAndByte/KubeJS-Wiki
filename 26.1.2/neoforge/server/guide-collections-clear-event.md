---
title: Call removeAll from a tag event
topic_id: core.server.guide-collections-clear-event
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-clear-event.example
section: Server scripts
related:
  - core.server.add-block-tag-entries
  - core.server.add-item-tag-entries
  - core.server.guide-collections-clear-wrapper
  - core.server.remove-item-tag-entry
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Tag ID, entries to add.
	const tag = event.add('kubejs:example_clear_event', 'minecraft:stick')
	// Remove all using the values below.
	event.removeAll('kubejs:example_clear_event')
	tag.add('minecraft:diamond')
	console.info('Call removeAll from a tag event (clear event) = ' + tag.id().toString())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stick = Item.of('minecraft:stick')
	// Create the item stack used below.
	const diamond = Item.of('minecraft:diamond')
	console.info(
		'Call removeAll from a tag event (retained event) = ' +
			(stick.hasTag('kubejs:example_clear_event') +
				' / ' +
				diamond.hasTag('kubejs:example_clear_event'))
	)
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Both items remain (`true / true`). To undo an addition made earlier in this callback, [remove the specific entry](guide-collections-clear-remove.md).
