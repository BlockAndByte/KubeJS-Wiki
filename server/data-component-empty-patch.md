---
layout: wiki
title: "Use an empty component patch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info('data-component-empty-patch ' + Components.patchOrEmptyOf(null).isEmpty())
})
```

## What it does

A null input produced an empty patch.
