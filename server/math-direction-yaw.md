---
layout: wiki
title: "Read direction yaw"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const D = Java.loadClass('net.minecraft.core.Direction')
  const d = D.EAST
  console.info('math-direction-yaw ' + (d.getYaw()))
})
```

## What it does

The east direction reports yaw 270.
