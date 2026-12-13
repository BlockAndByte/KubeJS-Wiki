---
layout: wiki
title: "Create a stack of two items"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const sticks = Item.of('minecraft:stick', 2)
  console.info('amount ' + sticks.id + ' ' + sticks.getCount())
})
```

## What it does

Prints the stick ID and a count of two.
