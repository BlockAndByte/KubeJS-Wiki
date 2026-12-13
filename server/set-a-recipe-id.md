---
layout: wiki
title: "Set a recipe ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `.id()` to give a recipe a stable name. The output item and recipe ID can differ. Here the output is stone bricks and the ID identifies the stonecutter recipe.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:stone_bricks_from_stone_stonecutting'
    event.remove({ id })
    event.stonecutting('minecraft:stone_bricks', 'minecraft:stone').id(id)
})
```

### Recipe preview
{: data-recipes="stone_bricks_from_stone_stonecutting"}

## What it does

Removes the original stonecutting recipe and registers its replacement under the same ID. Other recipes for stone bricks are unaffected.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cutting" %}

## Compatibility

Core KubeJS 26.1.2-8.0.8 rejects `.stage()` by default. Assigning an ID does not restrict who can craft the recipe.
