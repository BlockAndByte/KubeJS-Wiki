---
title: Read the generic damage source ID
topic_id: core.server.guide-access-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-damage.example
section: Server scripts
related:
  - core.server.reg-values
  - core.server.reg-access
  - core.server.reg-holders
  - core.server.reg-entry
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
		'Read the generic damage source ID = ' + access.damageSources().generic().getType()
	)
})
```

## What it does

Retrieves a generic damage source and logs its type, `generic`. No entity takes damage.
