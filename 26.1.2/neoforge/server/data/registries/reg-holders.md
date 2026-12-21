---
title: Read the registry behind a tag
topic_id: core.server.reg-holders
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-holders.example
section: Server scripts
related:
  - core.server.reg-access
  - core.server.guide-access-damage
  - core.server.reg-entry
  - core.server.reg-sample
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`planks.holders()` lists the underlying holders for a tag.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// List the items in the planks tag.
	const planks = items.getValues('#minecraft:planks')
	console.info(
		'reg-holders ' +
			[planks.registry().key().identifier(), planks.holders().size() === planks.size()].join(
				' / '
			)
	)
})
```

## What it does

The planks tag belongs to the item registry. Its holder count matched its size.
