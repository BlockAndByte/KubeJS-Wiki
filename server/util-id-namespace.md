---
layout: wiki
title: "Read an identifier namespace"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-id-namespace ' + (ID.namespace('minecraft:diamond_hoe')))
})
```

## What it does

Returns the namespace `minecraft`.
