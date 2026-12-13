---
layout: wiki
title: "Schedule a repeating server callback"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `setInterval(callback, delay)` for repeated callbacks and `clearInterval(handle)` to stop them.

```javascript
ServerEvents.loaded(event => {
    const data = event.server.persistentData
    let pulses = 0
    const handle = setInterval(() => {
        pulses++
        data.putInt('torch_pulses', pulses)
        if (pulses === 3) clearInterval(handle)
    }, '2t')
})
```

## What it does

Runs every two game ticks and stops after writing a count of three.
