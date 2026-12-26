---
title: "Recreate the blank slate recipe"
topic_id: addon.kubejs-addon-blood-magic.slate
kind: guide
addon_id: kubejs-addon-blood-magic
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-addon-blood-magic.slate.example1
---

Requires [KubeJS Blood Magic 1.20.1-1.0.3](https://www.curseforge.com/minecraft/mc-mods/kubejs-addon-blood-magic/files/9840001).

`kubejs/server_scripts/kubejs-addon-blood-magic_slate.js`

## Syntax

`event.recipes.bloodmagic.altar(output, input, minimumTier, lpCost, consumptionRate, drainRate).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'bloodmagic:blankslate'` | Item or stack produced by the recipe. |
| `input` | `'#forge:stone'` | Ingredient to process. |
| `minimumTier` | `0` | Lowest altar tier that can process this recipe. |
| `lpCost` | `1000` | Life points required for one operation. |
| `consumptionRate` | `5` | Rate at which the altar consumes life points. |
| `drainRate` | `5` | Rate used when the altar cannot sustain the recipe. |
| `id` | `'kubejs:slate'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.bloodmagic.altar(output, input, minimumTier, lpCost, consumptionRate, drainRate)` defines the altar recipe. Both rates are `5` in this example. The final `.id(...)` gives the replacement a new recipe ID.

## Example

```javascript
// Recreate the Blood Altar recipe for a blank slate.
ServerEvents.recipes(event => {
	// Remove the original recipe.
	event.remove({ id: 'bloodmagic:altar/slate' })
	// Set the blank slate output, stone input, minimum tier 0, cost 1,000 LP, consumption rate 5 and drain rate 5.
	event.recipes.bloodmagic.altar('bloodmagic:blankslate', '#forge:stone', 0, 1000, 5, 5).id('kubejs:slate')
})
```

## What it does

Replaces the original Blood Altar recipe with `kubejs:slate`. The recipe manager contained the new ID and the old ID was absent.
