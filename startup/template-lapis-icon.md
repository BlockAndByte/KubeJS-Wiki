---
layout: wiki
title: "Set lapis icon for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:template_lapis_icon', 'smithing_template')
    .appliesTo('Diamond tools')
    .ingredients('Diamond')
    .appliesToSlotDescription('Add a tool')
    .ingredientsSlotDescription('Add a diamond')
    .lapisIcon()
})
```

## What it does

Adds `minecraft:container/slot/lapis_lazuli` to the addition slot’s empty icon list. This registers the template item without adding a smithing recipe.
