---
layout: wiki
title: "Read the logger name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-logger ' + console.getLogger().getName())
})
```

## What it does

Logs the server logger name `KubeJS Server`.
