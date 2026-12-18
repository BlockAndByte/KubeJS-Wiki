---
title: Read the current thread name
topic_id: core.server.util-thread
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-thread.example
section: Server scripts
related:
  - core.server.util-mod-name
  - core.server.util-mod-version
  - core.server.util-version-number
  - core.server.util-version-string
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-thread ' + Platform.currentThreadName)
})
```

## What it does

The event ran on `Server thread` in the test instance.
