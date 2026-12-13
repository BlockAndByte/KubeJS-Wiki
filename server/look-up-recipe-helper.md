---
layout: wiki
title: "Look up a recipe helper"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.getRecipeFunction` to look up the helper used for the vanilla stone recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:stone'
    event.remove({ id })
    const smelt = event.getRecipeFunction('minecraft:smelting')
    smelt('minecraft:stone', 'minecraft:cobblestone').xp(0.1).cookingTime(200).id(id)
})
```

## Recipe preview
{: data-recipes="stone"}

## What it does

Smelts one cobblestone into one stone.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
