---
layout: wiki
title: "Build a resource path"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-resource ' + ID.resourcePath('minecraft:block/stone'))
})
```

## What it does

Reads the resource path `block/stone`.
