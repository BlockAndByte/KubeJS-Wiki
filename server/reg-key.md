---
layout: wiki
title: "Inspect the fallback registry key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
