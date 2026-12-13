---
layout: wiki
title: "Craft firework rockets"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_firework_rocket` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:firework_rocket'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_special_firework_rocket' })
        .merge({
            fuel: 'minecraft:gunpowder',
            result: {
                count: 3,
                id: 'minecraft:firework_rocket'
            },
            shell: 'minecraft:paper',
            star: 'minecraft:firework_star'
        })
        .id(id)
})
```

## What it does

Sets the output to three rockets and uses the vanilla shell, fuel and star ingredients.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
