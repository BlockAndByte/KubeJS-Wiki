---
layout: wiki
title: "Compare two ways to find the block registry"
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
	// Load the Registries Java class.
	const Keys = Java.loadClass('net.minecraft.core.registries.Registries')
	console.info(
		'Compare two ways to find the block registry = ' +
			(access.lookup(Keys.BLOCK).get() == access.block())
	)
})
```

## What it does

Looking up the block key returns the same registry as the container’s block accessor.
