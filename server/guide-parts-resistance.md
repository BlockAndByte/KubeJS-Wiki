---
layout: wiki
title: "Add fire resistance to a stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack. Changes apply only to the temporary stack.

```javascript
ServerEvents.loaded(event => {
  var stack = Item.of('minecraft:stick', { 'minecraft:damage_resistant': {types:'#minecraft:is_fire'} })
  console.info('Add fire resistance to a stack (resistance) = ' + (stack.get('minecraft:damage_resistant') != null))
})

ServerEvents.loaded(event => {
  var stack = Item.of('minecraft:stick')
  console.info('Add fire resistance to a stack (empty control) = ' + (stack.get('minecraft:damage_resistant') == null))
})
```

## What it does

The first stick has a damage resistance component. The ordinary stick in the second check has none. Both checks return `true`.
