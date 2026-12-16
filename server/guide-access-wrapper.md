---
layout: wiki
title: "Wrap the item registry by ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Store the of result in access.
	const access = Access.of()
	console.info(
		'Wrap the item registry by ID = ' + (access.wrapRegistry('minecraft:item') != null)
	)
})
```

## What it does

Using `minecraft:item` returns a registry wrapper. The null check reports `true`.
