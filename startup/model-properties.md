---
layout: wiki
title: "Register conditional model properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Handle ItemEvents.modelProperties with the callback below.
ItemEvents.modelProperties(event => {
	// Register using the values below.
	event.register('example:first', () => true)
	// Register all using the values below.
	event.registerAll('example:second', () => false)
})
```

## What it does

Registers two conditional callbacks under different IDs. Both `register` and `registerAll` wrote to the same conditional property registry. This script only registers callbacks. It supplies no item model that uses them.
