---
layout: wiki
title: "Call removeAll on a tag wrapper"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.tags('item', event => {
  var tag = event.add('kubejs:example_clear_wrapper', 'minecraft:stick')
  tag.removeAll()
  tag.add('minecraft:diamond')
  console.info('Call removeAll on a tag wrapper (clear wrapper) = ' + (tag.id().toString()))
})

ServerEvents.loaded(event => {
  var stick = Item.of('minecraft:stick')
  var diamond = Item.of('minecraft:diamond')
  console.info('Call removeAll on a tag wrapper (retained wrapper) = ' + (stick.hasTag('kubejs:example_clear_wrapper') + ' / ' + diamond.hasTag('kubejs:example_clear_wrapper')))
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Both items remain (`true / true`). To undo an addition made earlier in this callback, [remove the specific entry](guide-collections-clear-remove.md).
