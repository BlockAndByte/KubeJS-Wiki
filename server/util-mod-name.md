---
layout: wiki
title: "Read a mod name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-mod-name ' + Platform.getInfo('neoforge').getName())
})
```

## What it does

The loader entry’s display name is `NeoForge`.
