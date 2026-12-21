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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`event.elementIds.contains(identifier)` checks registry membership during tag loading. Convert the string to an identifier first.

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`event.elementIds.contains(Id.parse('minecraft:stick'))`

## Example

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
