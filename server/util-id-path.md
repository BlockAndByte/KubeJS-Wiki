---
layout: wiki
title: "Read an identifier path"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-path ' + ID.path('minecraft:block/stone'))
})
```

## What it does

Returns `block/stone` without the namespace.
