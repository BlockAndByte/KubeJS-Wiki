---
layout: wiki
title: "Read the logger name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-console-logger ' + (console.getLogger().getName()))
})
```

## What it does

Logs the server logger name `KubeJS Server`.
