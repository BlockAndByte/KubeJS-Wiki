---
layout: wiki
title: "Read the debug flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-console-debug ' + console.getDebugEnabled())
})
```

## What it does

The test environment had debug logging disabled.
