---
layout: wiki
title: "Reschedule with a new delay"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const clock = event.server.getScheduledEvents()
  const start = clock.currentTick
  const pending = event.server.scheduleInTicks(2, task => {
    console.info('server-task-delay ' + (task.timer + ' / ' + (clock.currentTick - start)))
  })
  pending.reschedule(3)
})
```

## What it does

Changes the pending timer from two to three ticks. The callback observed a scheduler counter change of four during server startup.
