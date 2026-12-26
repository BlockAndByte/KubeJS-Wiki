---
title: Name an item stack
topic_id: core.server.stack-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-name.example
section: Server scripts
related:
  - core.server.stack-block
  - core.server.stack-find
  - core.server.stack-glint
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`hoe.areItemsEqual(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `named` | Second value to compare. |

`hoe.areComponentsEqual(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `named` | Second value to compare. |

Compare `areItemsEqual(other)` for the item type and `areComponentsEqual(other)` for stack data. Only one hoe has a custom name.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Create the item stack used below.
	// Item ID, component values.
	const named = Item.of('minecraft:diamond_hoe', { 'minecraft:custom_name': 'Garden Hoe' })
	console.info(
		'compare ' +
			hoe.areItemsEqual(named) +
			' ' +
			hoe.areComponentsEqual(named) +
			' ' +
			named.toItemString() +
			' ' +
			named.componentString
	)
})
```

## What it does

Both hoes had the same item type but different components. `toItemString()` printed the full stack and `.componentString` printed the component changes.

## Issues

> `withCustomName()` raised a Java method conflict in the test installation. The `minecraft:custom_name` component worked.
