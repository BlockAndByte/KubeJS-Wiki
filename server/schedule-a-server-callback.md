---
layout: wiki
title: "Schedule a server callback"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use `setTimeout(callback, delay)` to run a callback once. The delay `2t` is two game ticks. The returned handle can be passed to `clearTimeout()`.

```javascript
ServerEvents.loaded(event => {
    const data = event.server.persistentData
    setTimeout(() => data.putInt('torch_timer', 1), '2t')
})
```

## What it does

Writes a server persistent-data marker after two ticks. A cancelled timer leaves its marker unset.
