---
layout: wiki
title: "Read the game version number"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-version-number ' + Platform.getMinecraftVersion())
})
```

## What it does

The numeric code for this build is `2601`.
