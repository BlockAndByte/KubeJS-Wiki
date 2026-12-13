---
layout: wiki
title: "Generate an item definition"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  event.itemDefinition('example:tool', 'minecraft:item/diamond_hoe', null)
})
```

## What it does

Creates `items/tool.json` with a `minecraft:model` reference to the existing diamond hoe model. This generates a resource without registering new content.
