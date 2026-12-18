---
title: Look up an item by name
topic_id: core.server.stack-find
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-find.example
section: Server scripts
related:
  - core.server.stack-speed
  - core.server.stack-block
  - core.server.stack-name
  - core.server.stack-glint
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'stack-find ' + Item.findItem('minecraft:diamond_hoe').orThrow.value().toString()
	)
})
```

## What it does

Resolves a known ID. `getOrThrow()` unwraps the result, and `value()` returns the item held by the registry entry.
