---
layout: wiki
title: "Set custom base icon for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:template_add_applies_to_slot_icon', 'smithing_template')
    .appliesTo('Diamond tools')
    .ingredients('Diamond')
    .appliesToSlotDescription('Add a tool')
    .ingredientsSlotDescription('Add a diamond')
    .addAppliesToSlotIcon('minecraft:container/slot/diamond')
})
```

## What it does

Adds `minecraft:container/slot/diamond` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
