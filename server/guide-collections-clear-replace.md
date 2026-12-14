---
layout: wiki
title: "Replace a tag after adding an entry"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.tags('item', event => {
  var tag = event.add('kubejs:example_tag_replace', 'minecraft:stick')
  tag.replace()
  tag.add('minecraft:diamond')
  console.info('Replace a tag after adding an entry (clear replace) = ' + (tag.id().toString()))
})

ServerEvents.loaded(event => {
  var stick = Item.of('minecraft:stick')
  var diamond = Item.of('minecraft:diamond')
  console.info('Replace a tag after adding an entry (retained replace) = ' + (stick.hasTag('kubejs:example_tag_replace') + ' / ' + diamond.hasTag('kubejs:example_tag_replace')))
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Both items remain (`true / true`). To undo an addition made earlier in this callback, [remove the specific entry](guide-collections-clear-remove.md).
