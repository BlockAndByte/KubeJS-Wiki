---
layout: wiki
title: "Check whether debug lines will print"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-debug-output ' + console.shouldPrintDebug())
})
```

## What it does

The logger reported that debug messages would be suppressed.
