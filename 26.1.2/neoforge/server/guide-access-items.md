---
title: Check whether the item registry has entries
topic_id: core.server.guide-access-items
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-items.example
section: Server scripts
related:
  - core.server.validate-painting-size
  - core.server.guide-access-blocks
  - core.server.reg-song-sound
  - core.server.guide-access-planks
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
	console.info('Check whether the item registry has entries = ' + (access.item().size() > 0))
})
```

## What it does

The item registry contains at least one entry. The exact count depends on the installed mods.
