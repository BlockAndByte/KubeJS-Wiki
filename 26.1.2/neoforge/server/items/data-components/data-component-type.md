---
title: Resolve a component type
topic_id: core.server.data-component-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-type.example
section: Server scripts
related:
  - core.server.data-component-info
  - core.server.stack-reset-components
  - core.server.data-component-map-text
  - core.server.data-component-patch-text
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.wrapType('minecraft:damage')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-type ' +
			(Components.wrapType('minecraft:damage') ===
				Registry.of('minecraft:data_component_type').get('minecraft:damage'))
	)
})
```

## What it does

The resolved damage component is the same entry as the registry lookup.
