---
layout: wiki
title: "Repair items by crafting"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_repairitem` recipe under its original ID. Minecraft supplies the repair rules. The vanilla recipe contains only the type. It has no ingredient list or result stack to edit.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:repair_item'
    event.remove({ id })
    event.custom({ type: 'minecraft:crafting_special_repairitem' })
        .id(id)
})
```

## What it does

Registers the built-in item repair rule under `minecraft:repair_item`. Minecraft determines the result from the input items.

## Modifiers

Only the recipe ID is configurable here.

{% include modifiers.md type="repair" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
