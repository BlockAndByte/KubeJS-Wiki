---
layout: wiki
title: "Create a Minecraft identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-mc ' + ID.mc('diamond_hoe'))
})
```

## What it does

Builds the identifier `minecraft:diamond_hoe`.
