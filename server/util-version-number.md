---
layout: wiki
title: "Read the game version number"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-version-number ' + (Platform.getMinecraftVersion()))
})
```

## What it does

The numeric code for this build is `2601`.
