---
layout: wiki
title: "Add a fade color to a firework star"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_firework_star_fade` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:firework_star_fade'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_special_firework_star_fade' })
        .merge({
            dye: '#minecraft:dyes',
            result: {
                id: 'minecraft:firework_star'
            },
            target: 'minecraft:firework_star'
        })
        .id(id)
})
```

## What it does

Applies a dye to an existing firework star. The result remains a firework star.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
