---
title: Check whether the block registry has entries
topic_id: core.server.guide-access-blocks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-blocks.example
section: Server scripts
related:
  - core.server.reg-tag
  - core.server.guide-access-items
  - core.server.guide-access-planks
  - core.server.guide-access-context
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
	console.info('Check whether the block registry has entries = ' + (access.block().size() > 0))
})
```

## What it does

The block registry is populated when this callback runs.
