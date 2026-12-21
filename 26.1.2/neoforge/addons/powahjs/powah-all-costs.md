---
title: Scale the cost of every energizing recipe
topic_id: addon.powahjs.powah-all-costs
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-all-costs.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Apply one multiplier to energizing recipes. Test this separately from other energy changes.

To change only the niotic crystal cost, use [the filtered overload](powah-one-cost.md) instead.

## Syntax

`Powah.scaleEnergizingEnergy(event, multiplier)` takes the recipe event and a factor. Passing 0.5 halves every energizing cost.

## Example

```javascript
// Change the energy cost of all energizing recipes.
ServerEvents.recipes(event => {
	// Multiply each positive cost by one half.
	// Event, multiplier.
	Powah.scaleEnergizingEnergy(event, 0.5)
})
```

## What it does

In Powah 7.0.4-alpha, the recipe costs dropped to 5,000 FE for energized steel, 150,000 FE for niotic crystal and 500,000 FE for spirited crystal.
