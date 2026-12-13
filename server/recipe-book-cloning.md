---
layout: wiki
title: "Clone a written book"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_bookcloning` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:book_cloning'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_special_bookcloning' })
        .merge({
            material: '#minecraft:book_cloning_target',
            result: {
                id: 'minecraft:written_book'
            },
            source: 'minecraft:written_book'
        })
        .id(id)
})
```

## What it does

Uses a written book as the source and accepts a copy target from the `minecraft:book_cloning_target` tag.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
