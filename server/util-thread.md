---
layout: wiki
title: "Read the current thread name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-thread ' + Platform.getCurrentThreadName())
})
```

## What it does

The event ran on `Server thread` in the test instance.
