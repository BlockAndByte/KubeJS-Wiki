---
layout: wiki
title: "Merge recipe JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `recipe.merge(fields)` to replace top-level fields in the recipe JSON. The keys must match the recipe serializer. This example targets the furnace recipe by its exact ID.

```javascript
ServerEvents.recipes(event => {
    event.forEachRecipe({ id: 'minecraft:dried_kelp_from_smelting' }, recipe => {
        recipe.merge({ cookingtime: 80, experience: 0.5 })
    })
})
```

## Recipe preview
{: data-recipes="merge-recipe-json"}

## What it does

The vanilla furnace recipe still turns kelp into one dried kelp. Cooking takes 80 ticks and awards 0.5 experience.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

These methods apply to the furnace recipe in this example. Use them on the recipe inside the callback.

{% include modifiers.md type="cooking" %}

## Specialized crafting recipes
{: #specialized}

Supply the fields for the selected serializer in `.merge()`. This example restores the vanilla black bundle recipe, including its Equipment category and bundle dye group.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:black_bundle'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_transmute' })
        .merge({
            category: 'equipment',
            input: '#minecraft:bundles',
            material: 'minecraft:black_dye',
            result: {
                id: 'minecraft:black_bundle'
            }
        })
        .group('bundle_dye')
        .id(id)
})
```
