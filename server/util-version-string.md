---
layout: wiki
title: "Read the game version string"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-version-string ' + Platform.getMinecraftVersionString())
})
```

## What it does

The version string is `26.1` on this Minecraft 26.1.2 instance.
