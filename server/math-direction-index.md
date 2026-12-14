---
layout: wiki
title: "Read two direction indices"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const D = Java.loadClass('net.minecraft.core.Direction')
  const d = D.EAST
  console.info('math-direction-index ' + (d.getHorizontalIndex() + ' / ' + d.getIndex()))
})
```

## What it does

East has horizontal index 3 and full direction index 5.
