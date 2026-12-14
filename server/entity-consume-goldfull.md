---
layout: wiki
title: "Read the always-edible flag on a golden apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const food = Item.of('minecraft:golden_apple').get('minecraft:food')
  console.info('entity-consume-goldfull ' + (food.canAlwaysEat()))
})
```

## What it does

The golden apple’s food component returns `true` from `canAlwaysEat()`.
