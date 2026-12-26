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
  - core.server.reg-holders
  - core.server.reg-sample
  - core.server.reg-random
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`items.contains(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Identifies the entry. |

`items.containsValue(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `hoe` | Item or stack to use. |

`items.contains(id)` tests an identifier. `items.containsValue(item)` checks the registered object.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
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
