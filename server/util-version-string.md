---
layout: wiki
title: "Read the game version string"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-version-string ' + (Platform.getMinecraftVersionString()))
})
```

## What it does

The version string is `26.1` on this Minecraft 26.1.2 instance.
