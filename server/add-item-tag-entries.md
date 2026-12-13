---
layout: wiki
title: "Add items to a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `ServerEvents.tags('item', ...)` and pass the tag ID and a list of item IDs to `event.add`.

```javascript
ServerEvents.tags('item', event => {
    event.add('example:plant_fibers', ['minecraft:sugar_cane', 'minecraft:bamboo'])
})
```

## What it does

Adds bamboo and sugar cane to the item tag `example:plant_fibers`.
