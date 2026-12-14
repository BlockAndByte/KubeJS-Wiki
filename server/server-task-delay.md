---
layout: wiki
title: "Reschedule with a new delay"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const pending = event.server.scheduleInTicks(2, task => {
    console.info('server-task-delay ' + (task.timer + ' / ' + task.ofTicks))
  })
  pending.reschedule(3)
})
```

## What it does

Changes the pending timer from two to three ticks. The callback reports `3 / true`, confirming the stored delay and tick mode.
