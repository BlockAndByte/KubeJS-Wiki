---
layout: wiki
title: "Find a sound by ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-registry ' + (Utils.getSound('minecraft:block.stone.break').location()))
})
```

## What it does

Reads back the registered ID of the stone breaking sound without playing it.
