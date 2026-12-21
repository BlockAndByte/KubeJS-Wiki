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
  - core.server.guide-access-blocks
  - core.server.guide-access-planks
  - core.server.guide-access-registry
  - core.server.guide-access-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.item().size()` counts item registry entries.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	console.info('Check whether the item registry has entries = ' + (access.item().size() > 0))
})
```

## What it does

The item registry contains at least one entry. The exact count depends on the installed mods.
