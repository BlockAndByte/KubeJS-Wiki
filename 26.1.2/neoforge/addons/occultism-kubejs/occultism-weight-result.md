---
title: Set an Occultism result weight
topic_id: addon.occultism-kubejs.occultism-weight-result
kind: guide
addon_id: occultism-kubejs
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.occultism-weight-result.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Set quantity and weight separately.

## Syntax

`WeightedRecipeResult.of(item, count, weight)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |
| `count` | `2` | Number of units in the resulting stack or ingredient. |
| `weight` | `5` | Relative weight when choosing among entries. |

`WeightedRecipeResult.of(item, count, weight)` keeps stack size and selection weight separate. The example supplies two sticks with weight five.

## Example

```javascript
// Run once on the first player tick after the script loads.
let weightresultChecked = false

// Set quantity and weight separately.
PlayerEvents.tick(event => {
	if (weightresultChecked) return
	weightresultChecked = true
	// Create a result containing two sticks with weight five.
	// Item, count, selection weight.
	const output = WeightedRecipeResult.of('minecraft:stick', 2, 5)
	console.info('Output weight ' + output.stack.getCount() + '/' + output.weight())
})
```

## What it does

The stack count is two and the selection weight is five. This example builds the result without running a ritual.
