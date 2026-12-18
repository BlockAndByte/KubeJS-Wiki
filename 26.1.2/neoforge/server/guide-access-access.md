---
title: Get the underlying registry access
topic_id: core.server.guide-access-access
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-access.example
section: Server scripts
related:
  - core.server.reg-size
  - core.server.util-registry
  - core.server.reg-key
  - core.server.guide-access-cache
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
	console.info('Get the underlying registry access = ' + (access.registryAccess() != null))
})
```

## What it does

The container’s registry access is available when the server loads.
