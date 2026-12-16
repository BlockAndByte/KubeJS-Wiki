---
layout: wiki
title: "Expand an unqualified identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-default ' + ID.string('diamond_hoe'))
})
```

## What it does

Adds `minecraft` when the input has no namespace. The result is `minecraft:diamond_hoe`.
