---
layout: wiki
title: "Track a chicken spawn check"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
EntityEvents.checkSpawn('minecraft:chicken', event => {
    event.entity.addTag('audit_spawn_checked')
})
```

## What it does

Tags the chicken during the spawn check. The sheep in the same test did not receive the tag.
