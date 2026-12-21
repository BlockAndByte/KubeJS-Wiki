---
title: Parse a component ID
topic_id: core.server.data-component-read-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-read-type.example
section: Server scripts
related:
  - core.server.guide-parts-modifiers
  - core.server.data-component-visual
  - core.server.data-component-read-map
  - core.server.data-component-read-patch
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.readComponentType(new Reader('minecraft:damage'))`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		'data-component-read-type ' +
			(Components.readComponentType(new Reader('minecraft:damage')) ===
				Registry.of('minecraft:data_component_type').get('minecraft:damage'))
	)
})
```

## What it does

The component read from the string matches the damage registry entry.
