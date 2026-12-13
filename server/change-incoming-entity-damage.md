---
layout: wiki
title: "Change incoming entity damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
EntityEvents.beforeHurt('minecraft:pig', event => {
    event.damage = 1
})
```

## What it does

Sets incoming pig damage to one point. The test applies a three-point hit and checks that the pig loses one point of health.
