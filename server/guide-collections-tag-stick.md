---
layout: wiki
title: "Look up an element ID during tag loading"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
ServerEvents.tags('item', event => {
	// Load the Identifier Java class.
	const Id = Java.loadClass('net.minecraft.resources.Identifier')
	console.info(
		'Look up an element ID during tag loading (tag stick) = ' +
			event.getElementIds().contains(Id.parse('minecraft:stick'))
	)
})

// Apply these tag changes when tags load or reload.
ServerEvents.tags('item', event => {
	// Load the Identifier Java class.
	const Id = Java.loadClass('net.minecraft.resources.Identifier')
	console.info(
		'Look up an element ID during tag loading (tag none) = ' +
			event.getElementIds().contains(Id.parse('minecraft:missing_example'))
	)
})
```

## What it does

The stick ID is present. The missing example ID is absent. Use identifiers here because stack components may still be loading.
