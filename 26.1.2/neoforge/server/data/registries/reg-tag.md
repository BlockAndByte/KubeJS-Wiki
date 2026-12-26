---
title: Check membership in an item tag
topic_id: core.server.reg-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-tag.example
section: Server scripts
related:
  - core.server.inspect-registry-copy
  - core.server.reg-size
  - core.server.reg-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`items.getValues(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'#minecraft:planks'` | Identifies the entries to retrieve. |

`items.getValues('#minecraft:planks')` selects a tag. Check IDs with `contains` and items with `containsValue`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// List the items in the planks tag.
	const planks = items.getValues('#minecraft:planks')
	console.info(
		'reg-tag ' +
			[
				planks.size(),
				planks.empty,
				planks.contains('minecraft:oak_planks'),
				planks.containsValue(items.get('minecraft:stone'))
			].join(' / ')
	)
})
```

## What it does

Reads the planks tag and checks that it contains oak planks and excludes stone. The count depends on your tags.
