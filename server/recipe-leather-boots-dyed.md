---
layout: wiki
title: "Dye leather boots"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_dye` recipe under its original ID.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:leather_boots_dyed'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_dye' })
        .merge({
            category: 'misc',
            dye: '#minecraft:dyes',
            result: {
                id: 'minecraft:leather_boots'
            },
            target: 'minecraft:leather_boots'
        })
        .group('dyed_armor')
        .id(id)
})
```

## What it does

Accepts leather boots and dyes. The result stays in the `dyed_armor` recipe book group.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="component" %}

Pass `category` through `.merge()`. This recipe has no KubeJS component named `category`, so `.set('category', …)` raises an error.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
