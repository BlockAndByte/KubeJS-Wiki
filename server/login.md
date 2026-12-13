---
layout: wiki
title: "Log a player joining"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
PlayerEvents.loggedIn(event => {
  console.info('loggedIn ' + event.getEntity().getName().getString())
})
```

## What it does

The server logs the joining player’s name.
