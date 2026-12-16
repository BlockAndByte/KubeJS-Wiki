---
layout: wiki
title: "Inspect a visual component patch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
