---
layout: wiki
title: "Match item components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
  const damage = { 'minecraft:damage': 7 }
  const a = Ingredient.withData(['minecraft:diamond_hoe'], damage)
  const b = Ingredient.withData(['minecraft:diamond_hoe'], damage, true)
  console.info('ingredient-data ' + (a.test(hoe) + ' ' + a.test(Item.of('minecraft:diamond_hoe')) + ' ' + b.test(hoe) + ' ' + b.test(Item.of('minecraft:diamond_hoe'))))
})
```

## What it does

The two-argument filter matched a hoe with seven damage points and rejected a fresh hoe. The `true` overload rejected both test stacks.
