---
layout: wiki
title: "Call removeAll from a tag event"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.tags('item', event => {
  var tag = event.add('kubejs:example_clear_event', 'minecraft:stick')
  event.removeAll('kubejs:example_clear_event')
  tag.add('minecraft:diamond')
  console.info('Call removeAll from a tag event (clear event) = ' + (tag.id().toString()))
})

ServerEvents.loaded(event => {
  var stick = Item.of('minecraft:stick')
  var diamond = Item.of('minecraft:diamond')
  console.info('Call removeAll from a tag event (retained event) = ' + (stick.hasTag('kubejs:example_clear_event') + ' / ' + diamond.hasTag('kubejs:example_clear_event')))
})
```

## What it does

The first callback adds a stick, changes the example tag and adds a diamond. The second checks membership after loading. Both items remain (`true / true`). To undo an addition made earlier in this callback, [remove the specific entry](guide-collections-clear-remove.md).
