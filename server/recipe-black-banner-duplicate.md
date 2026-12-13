---
layout: wiki
title: "Duplicate a black banner"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_bannerduplicate` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:black_banner_duplicate'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_special_bannerduplicate' })
        .merge({
            banner: 'minecraft:black_banner',
            result: {
                id: 'minecraft:black_banner'
            }
        })
        .id(id)
})
```

## What it does

Selects black banners for the duplication recipe. The output is another black banner.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
