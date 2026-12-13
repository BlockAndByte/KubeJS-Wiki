---
layout: wiki
title: "Craft tipped arrows"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_imbue` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:tipped_arrow'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_imbue' })
        .merge({
            category: 'misc',
            material: 'minecraft:arrow',
            result: {
                count: 8,
                id: 'minecraft:tipped_arrow'
            },
            source: 'minecraft:lingering_potion'
        })
        .id(id)
})
```

## What it does

Uses a lingering potion as the source and arrows as the material. Sets the output count to eight.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="component" %}

Pass `category` through `.merge()`. This recipe has no KubeJS component named `category`, so `.set('category', …)` raises an error.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
