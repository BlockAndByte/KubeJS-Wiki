---
layout: wiki
title: "Locate the item stack parsing cache"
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
	console.info('Locate the item stack parsing cache = ' + (access.itemStackParseCache() != null))
})
```

## What it does

The registry container exposes a cache during server startup. The check does not change its contents.
