---
layout: wiki
title: "Check possible item stack values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:diamond')
  console.info('stack-like ' + ([stack, 'minecraft:diamond', 3, null].map(v => Item.isItemStackLike(v)).join(', ')))
})
```

## What it does

Returns `true` for the constructed item stack and `false` for a string ID, a number and `null`.
