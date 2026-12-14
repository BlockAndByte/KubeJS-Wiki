---
layout: wiki
title: "Get the event that owns a tag wrapper"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.tags('item', event => {
  var tag = event.get('minecraft:planks')
  console.info('Get the event that owns a tag wrapper = ' + (tag.event() == event))
})
```

## What it does

The wrapper points back to the same item tag event.
