---
title: Locate the item stack parsing cache
topic_id: core.server.guide-access-cache
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-cache.example
section: Server scripts
related:
  - core.server.guide-access-access
  - core.server.reg-key
  - core.server.block-lookup
  - core.server.guide-access-lookup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.itemStackParseCache()` returns the parsing cache. This check tests availability only.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	console.info('Locate the item stack parsing cache = ' + (access.itemStackParseCache() != null))
})
```

## What it does

The registry container exposes a cache during server startup. The check does not change its contents.
