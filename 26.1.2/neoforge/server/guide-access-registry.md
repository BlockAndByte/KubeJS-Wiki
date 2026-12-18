---
title: Compare two ways to find the block registry
topic_id: core.server.guide-access-registry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-registry.example
section: Server scripts
related:
  - core.server.guide-access-planks
  - core.server.guide-access-list
  - core.server.reg-size
  - core.server.guide-access-items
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
