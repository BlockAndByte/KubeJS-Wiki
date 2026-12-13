---
layout: wiki
title: "Customize a crafting remainder"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Attach `.customIngredientAction()` to the recipe and register a `ServerEvents.modifyRecipeIngredient` handler with the same callback ID. Use `event.exit(stack)` to supply the item stack.

```javascript
ServerEvents.modifyRecipeIngredient('minecraft:return_bowl', event => {
    event.exit(Item.of('minecraft:bowl'))
})

ServerEvents.recipes(event => {
    const id = 'minecraft:mushroom_stew'
    event.remove({ id })
    event.shapeless('minecraft:mushroom_stew', [
        'minecraft:brown_mushroom',
        'minecraft:red_mushroom',
        'minecraft:bowl'
    ]).customIngredientAction('minecraft:bowl', 'minecraft:return_bowl').id(id)
})
```

## Recipe preview
{: data-recipes="mushroom_stew"}

## What it does

The callback supplies the remainder for the bowl slot. The mushrooms are consumed, the bowl is returned, and the crafted result is one mushroom stew.

Use this script on its own. The other mushroom stew examples also replace the same recipe ID.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
