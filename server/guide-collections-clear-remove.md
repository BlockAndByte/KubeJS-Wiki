---
layout: wiki
title: "Remove one entry from a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.tags('item', event => {
  var tag = event.add('kubejs:example_tag_remove', 'minecraft:stick')
  tag.remove('minecraft:stick')
  tag.add('minecraft:diamond')
  console.info('Remove one entry from a tag (clear remove) = ' + (tag.id().toString()))
})

ServerEvents.loaded(event => {
  var stick = Item.of('minecraft:stick')
  var diamond = Item.of('minecraft:diamond')
  console.info('Remove one entry from a tag (retained remove) = ' + (stick.hasTag('kubejs:example_tag_remove') + ' / ' + diamond.hasTag('kubejs:example_tag_remove')))
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Only the diamond remains (`false / true`).
