---
title: Look up the item registry by key
topic_id: core.server.guide-access-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-lookup.example
section: Server scripts
related:
  - core.server.guide-access-cache
  - core.server.block-lookup
  - core.server.reg-values
  - core.server.reg-access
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
	console.info('Look up the item registry by key = ' + access.lookup(Keys.ITEM).present)
})
```

## What it does

The item registry lookup returns a populated optional. The example checks it before using the value.
