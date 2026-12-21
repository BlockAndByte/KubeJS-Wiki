---
title: Scale the cost of a single energizing recipe
topic_id: addon.powahjs.powah-one-cost
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-one-cost.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a recipe ID to change one energy cost. Run this example without the global multiplier.

## Syntax

`Powah.scaleEnergizingEnergy(event, filter, multiplier)` applies the factor only to matching recipes. The example selects the original niotic crystal ID.

## Example

```javascript
// Reduce the cost of one energizing recipe.
ServerEvents.recipes(event => {
	// Charge half the usual energy for a niotic crystal.
	// Event, recipe filter, multiplier.
	Powah.scaleEnergizingEnergy(event, { id: 'powah:energizing/niotic_crystal' }, 0.5)
})
```

## What it does

Niotic crystal dropped from 300,000 to 150,000 FE. Energized steel stayed at 10,000 FE and spirited crystal stayed at 1,000,000 FE.
