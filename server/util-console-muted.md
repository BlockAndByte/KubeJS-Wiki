---
layout: wiki
title: "Check whether the console is muted"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-muted ' + console.getMuted())
})
```

## What it does

The test console was unmuted, so the log showed `false`.
