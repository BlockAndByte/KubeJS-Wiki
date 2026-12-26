---
title: Read the default result weight
topic_id: addon.occultism-kubejs.occultism-weight-default
kind: guide
addon_id: occultism-kubejs
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.occultism-weight-default.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the weight assigned to an item string.

## Syntax

`WeightedRecipeResult.ofString(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:iron_ingot'` | Item identifier to parse as a loot entry. |

`output.weight()`

`WeightedRecipeResult.ofString(itemId)` creates an output with the default weight. Read it with `.weight()`.

## Example

```javascript
// Run once on the first player tick after the script loads.
let weightdefaultChecked = false

// Read the weight assigned to an item string.
PlayerEvents.tick(event => {
	if (weightdefaultChecked) return
	weightdefaultChecked = true
	// Create a weighted result without a weight argument.
	const output = WeightedRecipeResult.ofString('minecraft:iron_ingot')
	console.info('Default weight ' + output.weight())
})
```

## What it does

A single item string produces a result with weight one.
