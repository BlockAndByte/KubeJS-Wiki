---
layout: wiki
title: "Cancel block drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
BlockEvents.drops('minecraft:stone', event => {
    event.cancel()
})
```

## What it does

Cancels the stone drop event. The dirt drop event remains uncancelled.
