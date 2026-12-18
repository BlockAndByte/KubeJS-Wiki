---
layout: wiki
title: "Scale one energizing cost"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use a recipe ID to change one energy cost. Run this example without the global multiplier.

```javascript
// Reduce the cost of one energizing recipe.
ServerEvents.recipes(event => {
	// Charge half the usual energy for a niotic crystal.
	Powah.scaleEnergizingEnergy(event, { id: 'powah:energizing/niotic_crystal' }, 0.5)
})
```

## What it does

Niotic crystal dropped from 300,000 to 150,000 FE. Energized steel stayed at 10,000 FE and spirited crystal stayed at 1,000,000 FE.
