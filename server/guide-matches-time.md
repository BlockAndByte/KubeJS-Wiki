---
layout: wiki
title: "Read a recipe’s cooking time in ticks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present. The example assumes the vanilla recipe is present. The example assumes the vanilla recipe is present.

```javascript
ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('Read a recipes cooking time in ticks (time) = ' + (recipe.get('cookingtime').intTicks()))
})

ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('Read a recipes cooking time in ticks (long) = ' + (recipe.get('cookingtime').ticks()))
})

ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('Read a recipes cooking time in ticks (units) = ' + (recipe.get('cookingtime').getUnits().size() > 0))
})
```

## What it does

Both tick getters return 200. The duration also exposes a nonempty list of units.
