---
title: Read a time-limited value
topic_id: core.server.util-expire
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-expire.example
section: Server scripts
related:
  - core.server.util-count
  - core.server.util-async
  - core.server.util-random
  - core.server.util-finish
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial calls value.
	let calls = 0
	// Load the Duration Java class.
	const value = Utils.expiringLazy(
		() => ++calls,
		Java.loadClass('java.time.Duration').ofSeconds(5)
	)
	console.info('util-expire ' + (value.get() + ' ' + value.get() + ' ' + calls))
})
```

## What it does

The two immediate reads reused the first value. This example does not check the value after the five-second lifetime.
