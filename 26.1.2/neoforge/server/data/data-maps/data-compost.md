---
title: Read a composting chance
topic_id: core.server.data-compost
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-compost.example
section: Server scripts
related:
  - core.server.data-map
  - core.server.data-types
  - core.server.set-a-biome-villager-type
  - core.server.set-a-copper-oxidation-target
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`compost.get(item)` can return `null`. The example assumes an apple has an entry before calling `chance()`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// Store the data map result in compost.
	const compost = items.getDataMap('neoforge:compostables')
	console.info(
		'data-compost ' +
			[
				compost.get(items.get('minecraft:apple')).chance(),
				compost.get(items.get('minecraft:diamond_hoe')) == null
			].join(' / ')
	)
})
```

## What it does

An apple had about a 65% chance to raise the compost level. The diamond hoe returned no entry. Check for a missing value before reading its chance in a modified pack.
