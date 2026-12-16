---
layout: wiki
title: "Check an unknown item name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('stack-lookup ' + Item.findItem('minecraft:missing_example').isSuccess())
})
```

## What it does

Checks whether a lookup succeeded before trying to unwrap it. The missing ID returns `false`.
