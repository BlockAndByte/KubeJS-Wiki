---
title: Look up an element ID during tag loading
topic_id: core.server.guide-collections-tag-stick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-tag-stick.example
section: Server scripts
related:
  - core.server.tag-key-item
  - core.server.guide-collections-tag-event
  - core.server.guide-collections-tag-id
  - core.server.guide-collections-holder-block-keys
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Load the Identifier Java class.
	const Id = Java.loadClass('net.minecraft.resources.Identifier')
	console.info(
		'Look up an element ID during tag loading (tag stick) = ' +
			event.elementIds.contains(Id.parse('minecraft:stick'))
	)
})

// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Load the Identifier Java class.
	const Id = Java.loadClass('net.minecraft.resources.Identifier')
	console.info(
		'Look up an element ID during tag loading (tag none) = ' +
			event.elementIds.contains(Id.parse('minecraft:missing_example'))
	)
})
```

## What it does

The stick ID is present. The missing example ID is absent. Use identifiers here because stack components may still be loading.
