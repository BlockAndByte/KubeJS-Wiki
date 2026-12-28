---
title: "Infuse iron boots with Swift"
topic_id: addon.kubethaum.matrix-swift
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.matrix-swift.example1
---

Try plain iron boots on the central pedestal. Put a flint on a side pedestal and supply Terra. Activate the altar and start the infusion with a wand. The first item in this builder is the display example. The mod decides which equipment can receive Swift.

Save this in `kubejs/server_scripts/matrix-swift.js`. Open a test world to load it.

## Syntax

`event.recipes.thaumaturge.infusion_enchantment(enchantment, displayStack, ingredients, costMap)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enchantment` | `'swift'` | Thaumaturge enchantment name. |
| `displayStack` | `'minecraft:iron_boots'` | Equipment shown in the recipe preview. |
| `ingredients` | `['minecraft:flint']` | Items on the surrounding pedestals. |
| `costMap` | `{ 'thaumaturge:terra': 1 }` | Essentia needed for the infusion. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Use the Thaumaturge enchantment name.
  event.recipes.thaumaturge.infusion_enchantment('swift', 'minecraft:iron_boots', ['minecraft:flint'], { 'thaumaturge:terra': 1 })
    .id('kubejs:flint_swift')
})
```

## What it does

The boots started without Swift. The matrix refused to start without flint. The completed craft consumed the flint and returned the boots with Swift I. The test used a wand with all research granted in Survival.
