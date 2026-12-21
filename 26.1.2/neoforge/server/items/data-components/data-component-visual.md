---
title: Inspect a visual component patch
topic_id: core.server.data-component-visual
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-visual.example
section: Server scripts
related:
  - core.server.guide-parts-unbreakable
  - core.server.guide-parts-modifiers
  - core.server.data-component-read-type
  - core.server.data-component-read-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Components.visualPatch(patch)` takes the previously created overrides. The example checks whether damage survives the conversion.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-visual ' +
			Components.visualPatch(Components.patchOf({ 'minecraft:damage': 4 }))
				.getPatch('minecraft:damage')
				.get()
	)
})
```

## What it does

The visual patch retains the damage override of 4.
