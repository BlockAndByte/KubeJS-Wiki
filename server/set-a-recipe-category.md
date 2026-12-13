---
layout: wiki
title: "Set a recipe category"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Shaped and shapeless recipes accept `.buildingCategory()`, `.equipmentCategory()` and `.redstoneCategory()`. Pick one. The named setter `.category('equipment')` also selects Equipment.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:diamond_hoe'
    event.remove({ id })
    event.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
        D: '#minecraft:diamond_tool_materials',
        S: 'minecraft:stick'
    }).equipmentCategory().id(id)
})
```

### Recipe preview
{: data-recipes="fixed_hoe"}

## What it does

Assigns the diamond hoe to Equipment in the crafting recipe book.

## Cooking
{: #cooking}

Cooking uses a separate category list. This furnace example selects Food.

```javascript
ServerEvents.recipes(event => {
    const id = 'minecraft:baked_potato'
    event.remove({ id })
    event.smelting('minecraft:baked_potato', 'minecraft:potato')
        .category('food').xp(0.35).cookingTime(200).id(id)
})
```

### Recipe preview
{: data-recipes="potato_furnace"}

The furnace recipe cooks one potato in 200 ticks and sets its category to Food.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
