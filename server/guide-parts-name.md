---
layout: wiki
title: "Set an item name at creation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
ServerEvents.loaded(event => {
  var stack = Item.of('minecraft:stick', { 'minecraft:item_name': 'Garden marker' })
  console.info('Set an item name at creation = ' + (stack.getHoverName().getString()))
})
```

## What it does

The temporary stick’s hover name reads `Garden marker`.
