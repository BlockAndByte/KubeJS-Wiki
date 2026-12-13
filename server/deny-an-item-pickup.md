---
layout: wiki
title: "Deny an item pickup"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ItemEvents.canPickUp('minecraft:feather', event => {
    event.cancel()
})
```

## What it does

Denies feather pickup. The control leaves stick pickup allowed.
