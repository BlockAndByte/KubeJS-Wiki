---
title: Check component patch conversion
topic_id: core.server.data-component-check-patch
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-check-patch.example
section: Server scripts
related:
  - core.server.data-component-patch
  - core.server.data-component-check-map
  - core.server.guide-parts-modifier
  - core.server.guide-parts-attribute
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.tryPatchOf({ 'minecraft:damage': 4 })`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-check-patch ' + Components.tryPatchOf({ 'minecraft:damage': 4 }).success
	)
})
```

## What it does

The damage object converted successfully into a patch.
