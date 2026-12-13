---
layout: wiki
title: "Set cooking experience"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `.xp(0.7)` to set the vanilla raw iron furnace recipe’s experience value. The script removes the existing entry and registers it again under the same vanilla recipe ID.

`.experience(0.7)` and `.xp(0.7)` set the same field.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:iron_ingot_from_smelting_raw_iron'
    event.remove({ id })
    event.smelting('minecraft:iron_ingot', 'minecraft:raw_iron').xp(0.7).cookingTime(200).id(id)
})
```

## Recipe preview
{: data-recipes="iron_ingot_from_smelting_raw_iron"}

## What it does

Smelts raw iron into an iron ingot and sets its experience value to 0.7.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
