---
title: Add a diamond to hive output
topic_id: addon.productivebeesjs.productivebees-bonus
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-bonus.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use an advanced oak beehive with a diamond bee. The script checks the bee type before adding a bonus.

## Syntax

`event.addOutput(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond')` | Item stack to use. |

Call `event.addOutput(stack)` in `ProductiveBeesEvents.hiveProduce` after filtering by bee ID. This appends the diamond.

## Example

```javascript
// Add a bonus drop when a diamond bee produces hive output.
ProductiveBeesEvents.hiveProduce(event => {
	// Keep the original outputs and append one diamond.
	if (String(event.beeId) === 'productivebees:gems/diamond') {
		// Append one diamond to the existing hive products.
		event.addOutput(Item.of('minecraft:diamond'))
	}
})
```

## What it does

The honey delivery added one diamond to the hive. The script appends the diamond to the existing output list. It leaves the hive’s original products in place.
