---
title: Read a tag’s values and keys
topic_id: core.server.reg-values
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-values.example
section: Server scripts
related:
  - core.server.block-lookup
  - core.server.guide-access-lookup
  - core.server.reg-access
  - core.server.guide-access-damage
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`planks.iterator().hasNext()` checks for a first entry without consuming it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// List the items in the planks tag.
	const planks = items.getValues('#minecraft:planks')
	console.info(
		'reg-values ' +
			[
				planks.keys.size(),
				planks.values.size(),
				planks.iterator().hasNext(),
				planks.holders().size()
			].join(' / ')
	)
})
```

## What it does

Counts the keys, values and underlying holders in the planks tag. All three sizes matched and the iterator had an entry.
