---
title: Wrap the item registry by ID
topic_id: core.server.guide-access-wrapper
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-wrapper.example
section: Server scripts
related:
  - core.server.guide-access-damage
  - core.server.guide-access-lookup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.wrapRegistry(id)` looks up a wrapper by registry identifier.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	console.info(
		'Wrap the item registry by ID = ' + (access.wrapRegistry('minecraft:item') != null)
	)
})
```

## What it does

Using `minecraft:item` returns a registry wrapper. The null check reports `true`.
