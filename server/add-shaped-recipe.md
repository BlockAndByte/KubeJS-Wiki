---
layout: wiki
title: "Add a shaped recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.shaped` to recreate the vanilla diamond pickaxe and diamond chestplate. The script keeps their existing recipe IDs.

```javascript
ServerEvents.recipes(event => {
    const pickaxe = 'minecraft:diamond_pickaxe'
    event.remove({ id: pickaxe })
    event.shaped('minecraft:diamond_pickaxe', ['XXX', ' S ', ' S '], {
        X: '#minecraft:diamond_tool_materials',
        S: 'minecraft:stick'
    }).id(pickaxe)

    const chestplate = 'minecraft:diamond_chestplate'
    event.remove({ id: chestplate })
    event.shaped('minecraft:diamond_chestplate', ['D D', 'DDD', 'DDD'], {
        D: 'minecraft:diamond'
    }).id(chestplate)
})
```

## Recipe preview
{: data-recipes="diamond_pickaxe diamond_chestplate"}

## What it does

Crafts one diamond pickaxe from three diamonds and two sticks, or one diamond chestplate from eight diamonds. The chestplate pattern leaves the top-center slot empty.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}

## Issues
{: #issues}

> Both `.noShrink()` and `.kjsShrink(false)` still trimmed a trailing blank column in KubeJS 26.1.2-8.0.8. For example, `['DS ']` loaded two columns wide. Do not rely on outer spaces to enforce a position in the crafting grid.
