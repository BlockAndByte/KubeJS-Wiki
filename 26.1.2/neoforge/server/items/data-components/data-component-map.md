---
title: Build a component map
topic_id: core.server.data-component-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-map.example
section: Server scripts
related:
  - core.server.guide-parts-resistance
  - core.server.data-component-patch
  - core.server.data-component-check-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Components.mapOf(values)` constructs a component map. Read its stored value with `.get(componentId)`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-map ' + Components.mapOf({ 'minecraft:damage': 4 }).get('minecraft:damage')
	)
})
```

## What it does

The map stores a damage value of 4.
