---
layout: wiki
title: "Build a component map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
