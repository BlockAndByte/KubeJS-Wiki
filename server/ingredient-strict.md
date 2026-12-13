---
layout: wiki
title: "Compare component filters"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const data = { 'minecraft:custom_name': 'Garden Hoe' }
  const hoe = Item.of('minecraft:diamond_hoe', data)
  const a = Ingredient.withData(['minecraft:diamond_hoe'], data, false)
  const b = Ingredient.withData(['minecraft:diamond_hoe'], data, true)
  console.info('ingredient-strict ' + (a.test(hoe) + ' ' + b.test(hoe) + ' ' + a.test(Item.of('minecraft:diamond_hoe'))))
})
```

## What it does

The `false` filter accepted the named hoe and rejected the ordinary one. The `true` filter rejected the named hoe too. Use the first form for this example.
