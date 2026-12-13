---
layout: wiki
title: "Craft a decorated pot"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_decorated_pot` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:decorated_pot'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_decorated_pot' })
        .merge({
            back: '#minecraft:decorated_pot_ingredients',
            front: '#minecraft:decorated_pot_ingredients',
            left: '#minecraft:decorated_pot_ingredients',
            result: {
                id: 'minecraft:decorated_pot'
            },
            right: '#minecraft:decorated_pot_ingredients'
        })
        .id(id)
})
```

## What it does

Accepts items from the decorated pot ingredients tag on all four sides. Each side has a separate field.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
