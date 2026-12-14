---
layout: wiki
title: "Read the always-edible flag on an apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const food = Item.of('minecraft:apple').get('minecraft:food')
  console.info('entity-consume-plainfull ' + (food.canAlwaysEat()))
})
```

## What it does

An apple’s food component returns `false` from `canAlwaysEat()`.
