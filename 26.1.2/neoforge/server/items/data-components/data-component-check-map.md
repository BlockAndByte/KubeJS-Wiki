---
title: Check component map conversion
topic_id: core.server.data-component-check-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-check-map.example
section: Server scripts
related:
  - core.server.data-component-map
  - core.server.data-component-patch
  - core.server.data-component-check-patch
  - core.server.guide-parts-modifier
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.tryMapOf({ 'minecraft:damage': 4 })`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-check-map ' + Components.tryMapOf({ 'minecraft:damage': 4 }).success
	)
})
```

## What it does

The damage object converted successfully into a map.
