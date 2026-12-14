---
layout: wiki
title: "Read an identifier path"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-id-path ' + (ID.path('minecraft:block/stone')))
})
```

## What it does

Returns `block/stone` without the namespace.
