---
title: Access the registry condition context
topic_id: core.server.guide-access-context
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-context.example
section: Server scripts
related:
  - core.server.inspect-registry-copy
  - core.server.guide-access-blocks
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
	console.info('Access the registry condition context = ' + (access.context() != null))
})
```

## What it does

Checks that the registry container supplies a condition context at server load.
