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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.lookup(Keys.ITEM)` returns an optional. Read `present` before accessing its value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	// Load the Registries Java class.
	const Keys = Java.loadClass('net.minecraft.core.registries.Registries')
	console.info('Look up the item registry by key = ' + access.lookup(Keys.ITEM).present)
})
```

## What it does

The item registry lookup returns a populated optional. The example checks it before using the value.
