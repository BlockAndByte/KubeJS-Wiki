---
layout: wiki
title: "Remove an item from a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Pass an item tag ID and the item to `event.remove`. This example changes the vanilla planks tag, which may affect recipes that use that tag.

```javascript
ServerEvents.tags('item', event => {
    event.remove('minecraft:planks', 'minecraft:birch_planks')
})
```

## What it does

Removes birch planks from the planks item tag while keeping oak planks in it.
