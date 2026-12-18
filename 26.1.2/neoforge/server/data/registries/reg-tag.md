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
  - core.server.guide-access-blocks
  - core.server.reg-size
  - core.server.reg-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Store the values result in planks.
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
