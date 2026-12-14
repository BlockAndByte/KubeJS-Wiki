---
layout: wiki
title: "Cancel a scheduled task by ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  let fired = false
  const pending = event.server.scheduleInTicks(2, () => { fired = true })
  pending.scheduledEvents.clear(pending.id)
  event.server.scheduleInTicks(6, () => {
    console.info('server-task-cancel-id ' + (fired))
  })
})
```

## What it does

Cancels the callback by ID through its own scheduler. A check six ticks later logged `false`. Use the scheduler on the task because the server getter can return a different queue.
