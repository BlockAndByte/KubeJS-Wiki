---
layout: wiki
title: "Run a startup lifecycle script"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
StartupEvents.init(event => {
    global.auditStartupOrder = 'init'
})

StartupEvents.postInit(event => {
    global.auditStartupOrder += ',postInit'
})
```

## What it does

Writes the two phases to shared state in order. The server-side test reads init,postInit after startup.
