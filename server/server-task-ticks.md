---
layout: wiki
title: "Schedule a callback in ticks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  let runs = 0
  event.server.scheduleInTicks(2, task => {
    runs++

    console.info('server-task-ticks ' + (runs + ' / ' + task.ofTicks))
  })
})
```

## What it does

Schedules a single callback with a two-tick delay. The log shows one execution with `ofTicks` set to `true`.
