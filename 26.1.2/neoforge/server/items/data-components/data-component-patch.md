---
title: Build a component patch
topic_id: core.server.data-component-patch
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-patch.example
section: Server scripts
related:
  - core.server.guide-parts-resistance
  - core.server.data-component-map
  - core.server.data-component-check-map
  - core.server.data-component-check-patch
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Components.patchOf(values)` creates overrides. In this example the damage override exists, so `.getPatch(componentId).get()` reads its value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-patch ' +
			Components.patchOf({ 'minecraft:damage': 4 }).getPatch('minecraft:damage').get()
	)
})
```

## What it does

The patch contains a damage override of 4. Use `getPatch` to read the optional override.
