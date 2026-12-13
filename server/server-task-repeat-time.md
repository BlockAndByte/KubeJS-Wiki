---
layout: wiki
title: "Repeat a task on a timer"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  let runs = 0
  event.server.scheduleRepeating(Java.loadClass('java.time.Duration').ofMillis(50), task => {
    runs++
    if (runs === 1) return
    task.clear()
    console.info('server-task-repeat-time ' + (runs + ' / ' + task.ofTicks))
  })
})
```

## What it does

Requests a repeating 50-millisecond timer. The second callback clears the timer and logs `2 / false`.
