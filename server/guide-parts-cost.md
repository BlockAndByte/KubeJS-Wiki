---
layout: wiki
title: "Set a repair cost component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
ServerEvents.loaded(event => {
  var stack = Item.of('minecraft:stick', { 'minecraft:repair_cost': 7 })
  console.info('Set a repair cost component = ' + (stack.get('minecraft:repair_cost')))
})
```

## What it does

The stick’s stored repair cost reads back as `7`. This does not calculate the final cost of an anvil operation.
