---
layout: wiki
title: "Count available registries"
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
	console.info('Count available registries = ' + (access.registries().count() > 0))
})
```

## What it does

The stream contains more than zero registries. Call `registries()` again if you need another stream.
