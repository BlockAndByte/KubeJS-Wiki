---
layout: wiki
title: "Check component patch conversion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	console.info(
		'data-component-check-patch ' + Components.tryPatchOf({ 'minecraft:damage': 4 }).isSuccess()
	)
})
```

## What it does

The damage object converted successfully into a patch.
