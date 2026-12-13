---
layout: wiki
title: "Define recipe viewer subtypes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
RecipeViewerEvents.registerSubtypes('item', event => {
  event.useComponents('minecraft:potion', ['minecraft:potion_contents'])
  event.useComponents('minecraft:enchanted_book')
})
```

## What it does

Records potion contents as the component for distinguishing potions. The enchanted book example uses the overload that takes just the item filter. Both create subtype records.
