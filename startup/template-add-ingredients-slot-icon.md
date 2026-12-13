---
layout: wiki
title: "Set custom addition icon for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:template_add_ingredients_slot_icon', 'smithing_template')
    .appliesTo('Diamond tools')
    .ingredients('Diamond')
    .appliesToSlotDescription('Add a tool')
    .ingredientsSlotDescription('Add a diamond')
    .addIngredientsSlotIcon('minecraft:container/slot/diamond')
})
```

## What it does

Adds `minecraft:container/slot/diamond` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
