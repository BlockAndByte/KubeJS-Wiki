---
layout: wiki
title: "Add an Infernal Furnace bonus"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Add a bonus to clay ball smelting without changing the brick recipe.

```javascript
// Apply the bonus after the installed mods have supplied their data.
ServerEvents.generateData('after_mods', event => {
	// Add one extra brick with a 50 percent chance.
	Thaumaturge.infernalBonus(event, 'minecraft:clay_ball', 'minecraft:brick', 1, 0.5)
})
```

## What it does

The Infernal Furnace bonus list for clay balls contains one entry for a single brick with a chance of 0.5. This checks the loaded bonus settings. Individual smelts can vary.
