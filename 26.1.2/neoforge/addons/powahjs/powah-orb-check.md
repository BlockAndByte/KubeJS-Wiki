---
title: Change energy during an orb check
topic_id: addon.powahjs.powah-orb-check
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-orb-check.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Run this example on its own with the standard Powah recipes. Use the input guard because the orb checks its recipe again while clearing its slots.

## Syntax

`PowahEvents.energizingCheck(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PowahEvents.energizingCheck` fires. |

In `PowahEvents.energizingCheck`, skip empty inputs and match the recipe ID. Set `event.energy` to the total cost in FE for that check.

## Example

```javascript
// Reduce the cost of charging a diamond without changing other recipes.
PowahEvents.energizingCheck(event => {
	// Ignore callbacks while the orb clears its inventory.
	if (event.inputs.empty) return

	// Apply the new cost only to the niotic crystal recipe.
	if (String(event.recipeId) === 'powah:energizing/niotic_crystal') {
		event.energy = 150000
	}
})
```

## What it does

The orb used 150,000 FE for a diamond and 1,000,000 FE for an emerald. Both recipes produced their usual crystals. Cancelling the check instead preserved the input. Cancelling at completion consumed the input and energy without producing an item.
