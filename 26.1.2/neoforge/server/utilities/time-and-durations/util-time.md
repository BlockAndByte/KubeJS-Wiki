---
title: Read the system clock
topic_id: core.server.util-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-time.example
section: Server scripts
related:
  - core.server.guide-clock-temporal
  - core.server.guide-clock-integer
  - core.server.guide-clock-subtract
  - core.server.guide-clock-zero
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-time ' +
			((Utils.systemTime > 0) +
				' / ' +
				Utils.isWrapped(Item.of('minecraft:stick')) +
				' / ' +
				Utils.isWrapped('stick'))
	)
})
```

## What it does

The system time was positive. `isWrapped` returned false for both the stick stack and the plain string in this callback.
