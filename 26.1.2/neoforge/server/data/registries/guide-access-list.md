---
title: Count available registries
topic_id: core.server.guide-access-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-list.example
section: Server scripts
related:
  - core.server.guide-access-planks
  - core.server.guide-access-registry
  - core.server.reg-size
  - core.server.util-registry
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.registries().count()` consumes the stream. Request another stream for a second pass.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	console.info('Count available registries = ' + (access.registries().count() > 0))
})
```

## What it does

The stream contains more than zero registries. Call `registries()` again if you need another stream.
