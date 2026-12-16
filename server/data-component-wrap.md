---
layout: wiki
title: "Wrap a damage component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-wrap ' +
			Components.tryWrapComponent('minecraft:damage', 6).getOrThrow().get()
	)
})
```

## What it does

The converted damage value unwraps to the integer 6.
