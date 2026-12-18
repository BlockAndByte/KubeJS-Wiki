---
layout: wiki
title: "Use an empty component map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info('data-component-empty-map ' + Components.mapOrEmptyOf(null).empty)
})
```

## What it does

A null input produced an empty map.
