---
layout: wiki
title: "Set tool icons for a smithing template"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:template_tool_icons', 'smithing_template')
    .appliesTo('Diamond tools')
    .ingredients('Diamond')
    .appliesToSlotDescription('Add a tool')
    .ingredientsSlotDescription('Add a diamond')
    .toolIcons()
})
```

## What it does

Adds `minecraft:container/slot/hoe`, `minecraft:container/slot/axe`, `minecraft:container/slot/sword`, `minecraft:container/slot/shovel`, `minecraft:container/slot/pickaxe` to the base slot’s empty icon list. This registers the template item without adding a smithing recipe.
