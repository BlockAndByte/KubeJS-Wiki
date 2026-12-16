---
layout: wiki
title: "Check for a dedicated server"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('server-dedicated ' + event.server.isDedicated())
})
```

## What it does

The isolated GameTest server reported `false`. A headless test server can differ from a dedicated server.
