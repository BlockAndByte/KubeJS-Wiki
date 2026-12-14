---
layout: wiki
title: "Cancel a pending task"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  let fired = false
  const pending = event.server.scheduleInTicks(2, () => { fired = true })
  pending.clear()
  event.server.scheduleInTicks(6, () => {
    console.info('server-task-cancel ' + (fired))
  })
})
```

## What it does

Cancels the pending callback directly. The later check logged `false` after the original deadline.
