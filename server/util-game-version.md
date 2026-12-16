---
layout: wiki
title: "Read the Minecraft version"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-game-version ' + Platform.getMcVersion())
})
```

## What it does

Returns `26.1` on Minecraft 26.1.2. This value omits the patch number.
