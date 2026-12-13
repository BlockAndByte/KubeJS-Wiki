---
layout: wiki
title: "Reschedule a task"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const clock = event.server.getScheduledEvents()
  const start = clock.currentTick
  const pending = event.server.scheduleInTicks(2, task => {
    console.info('server-task-again ' + (task.timer + ' / ' + (clock.currentTick - start)))
  })
  pending.reschedule()
})
```

## What it does

Recalculates the deadline of a pending task while keeping its two-tick timer. The callback observed a scheduler counter change of three during server startup.
