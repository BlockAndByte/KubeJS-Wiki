---
title: Inspect the fallback registry key
topic_id: core.server.reg-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-key.example
section: Server scripts
related:
  - core.server.util-registry
  - core.server.guide-access-access
  - core.server.guide-access-cache
  - core.server.block-lookup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	console.info('reg-key ' + [items.registry().key().identifier(), items.unknownKey()].join(' / '))
})
```

## What it does

Reads the registry identifier and its fallback key. The item wrapper used `unknown:unknown` for that key.
