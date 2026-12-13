---
layout: wiki
title: "Track eating an apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ItemEvents.foodEaten('minecraft:apple', event => {
    event.entity.addTag('audit_apple_eaten')
})
```

## What it does

Tags the player after eating an apple. The listener ran both for the last apple and for one from a stack of two. A carrot left the tag absent.
