---
layout: wiki
title: "Cancel a block left click"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
BlockEvents.leftClicked('minecraft:stone', event => {
    event.cancel()
})
```

## What it does

Cancels the stone left-click event. The dirt event remains uncancelled.
