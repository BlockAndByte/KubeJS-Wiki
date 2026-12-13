---
layout: wiki
title: "Decorate a shield"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_shielddecoration` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:shield_decoration'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_special_shielddecoration' })
        .merge({
            banner: '#minecraft:banners',
            result: {
                id: 'minecraft:shield'
            },
            target: 'minecraft:shield'
        })
        .id(id)
})
```

## What it does

Accepts banners from the vanilla banners tag and uses a shield as the base item.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
