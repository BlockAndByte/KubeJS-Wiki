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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.block().size()` counts block entries, independently of the number of possible states.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	console.info('Check whether the block registry has entries = ' + (access.block().size() > 0))
})
```

## What it does

The block registry is populated when this callback runs.
