---
title: Resolve an item registry entry
topic_id: core.server.reg-entry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-entry.example
section: Server scripts
related:
  - core.server.guide-access-damage
  - core.server.reg-holders
  - core.server.reg-painting-asset
  - core.server.reg-sample
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Look up minecraft:diamond_hoe in items.
	const hoe = items.get('minecraft:diamond_hoe')
	console.info(
		'reg-entry ' +
			[
				items.getId(hoe),
				items.getKey(hoe),
				items.contains('minecraft:diamond_hoe'),
				items.contains('minecraft:missing_example'),
				items.containsValue(hoe)
			].join(' / ')
	)
})
```

## What it does

Reads an item by ID and retrieves its identifier and registry key. The ID and value checks found the hoe. The made-up ID failed the membership check.
