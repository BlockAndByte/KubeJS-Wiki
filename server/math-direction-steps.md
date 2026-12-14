---
layout: wiki
title: "Read the step vector of a direction"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const D = Java.loadClass('net.minecraft.core.Direction')
  const d = D.EAST
  console.info('math-direction-steps ' + ([d.getX(), d.getY(), d.getZ()].join(', ')))
})
```

## What it does

East has a positive X step and zero Y and Z steps.
