---
title: "Add runic shielding with a flint offering"
topic_id: addon.kubethaum.matrix-shield
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.matrix-shield.example1
---

Try an uncharged iron chestplate on the central pedestal. Put a flint on a side pedestal and supply Terra. Activate the altar and start the infusion with a wand. The first item in this builder is the display example. The mod decides which equipment can receive shielding.

Save this in `kubejs/server_scripts/matrix-shield.js`. Open a test world to load it.

## Syntax

`event.recipes.thaumaturge.runic_augment(displayStack, ingredients, extra, costMap)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `displayStack` | `'minecraft:iron_chestplate'` | Equipment shown in the recipe preview. |
| `ingredients` | `['minecraft:flint']` | Items on the surrounding pedestals. |
| `extra` | `'minecraft:amethyst_shard'` | Additional ingredient for each charge already on the item. |
| `costMap` | `{ 'thaumaturge:terra': 1 }` | Essentia needed for the infusion. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Supply the display item, offerings, extra item per charge and aspect cost.
  event.recipes.thaumaturge.runic_augment('minecraft:iron_chestplate', ['minecraft:flint'], 'minecraft:amethyst_shard', { 'thaumaturge:terra': 1 })
    .id('kubejs:flint_shield')
})
```

## What it does

The chestplate started with no runic charge. The matrix refused to start without flint. The completed craft consumed the flint and returned the chestplate with one charge. The Survival test used a wand, all research granted and an uncharged chestplate. Higher charges were not tested.
