---
layout: wiki
title: "Read the component value type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info('data-component-info ' + Components.getTypeInfo('minecraft:damage').toString())
})
```

## What it does

The damage value type is `java.lang.Integer`.
