---
layout: wiki
title: "Read a background calculation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const task = Utils.supplyAsync(() => 6 * 7)
  task.thenAccept(result => {
    console.info('util-async ' + result)
  })
})
```

## What it does

The calculation returns 42. `thenAccept` logs that result when it becomes available.

## Issues

> Waiting synchronously with a five-second timeout inside the loading callback timed out. The completion callback worked.
