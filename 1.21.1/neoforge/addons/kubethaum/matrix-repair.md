---
title: "Reduce iron axe damage to one at an infusion altar"
topic_id: addon.kubethaum.matrix-repair
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.matrix-repair.example1
---

Place a damaged iron axe on the central pedestal and a flint on an outer pedestal. Supply at least one Terra from a nearby jar. Activate the matrix and use the wand again to begin.

Save this in `kubejs/server_scripts/matrix-repair.js`. Open a test world to load it.

## Syntax

`event.recipes.thaumaturge.infusion_patch(patch, catalyst, ingredients, costMap)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `patch` | `{ 'minecraft:damage': 1 }` | Component changes applied to the central item. |
| `catalyst` | `'minecraft:iron_axe'` | Item on the central pedestal. |
| `ingredients` | `['minecraft:flint']` | Items on the surrounding pedestals. |
| `costMap` | `{ 'thaumaturge:terra': 1 }` | Essentia needed for the infusion. |

`recipe.instability(risk)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `risk` | `0` | Base instability of this infusion. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Set damage to one on the catalyst after infusion.
  event.recipes.thaumaturge.infusion_patch({ 'minecraft:damage': 1 }, 'minecraft:iron_axe', ['minecraft:flint'], { 'thaumaturge:terra': 1 })
    .instability(0)
    .id('kubejs:mend_axe')
})
```

## What it does

The axe began with 40 damage. Without flint the matrix remained idle. With flint, the altar returned an iron axe with one damage and consumed the flint. The Survival test used a wand to activate the altar and checked the damage on the returned item.

## Issues

With KubeThaum 1.4 and Thaumaturge 1.1.1, setting `minecraft:damage` to zero in this recipe left the axe at 40 damage despite consuming the flint. The example uses one damage point. It does not fully repair the axe.
