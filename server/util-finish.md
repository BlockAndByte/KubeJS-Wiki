---
layout: wiki
title: "Run a background task"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  Utils.runAsync(() => {
    console.info('util-finish ' + (6 * 7))
  })
})
```

## What it does

The task logged 42 on a worker thread. Keep world and player updates on the game thread.
