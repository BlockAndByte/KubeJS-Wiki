---
title: Count registered items
topic_id: core.server.reg-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-size.example
section: Server scripts
related:
  - core.server.guide-access-registry
  - core.server.guide-access-list
  - core.server.util-registry
  - core.server.guide-access-access
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`items.entrySet.size()` counts entries. Compare it with the counts of keys and values.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	console.info(
		'reg-size ' +
			[
				items.entrySet.size(),
				items.valueMap.size(),
				items.values.size(),
				items.keys.size(),
				items.iterator().hasNext()
			].join(' / ')
	)
})
```

## What it does

The entry set, value map, value list and key set had equal sizes. The iterator had an entry. Counts depend on your mods.
