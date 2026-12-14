---
layout: wiki
title: "Read the pitch of a direction"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const D = Java.loadClass('net.minecraft.core.Direction')
  const d = D.EAST
  console.info('math-direction-pitch ' + (D.UP.getPitch() + ' / ' + d.getPitch() + ' / ' + D.DOWN.getPitch()))
})
```

## What it does

The pitch accessor returns 180 for up, 90 for east and 0 for down.
