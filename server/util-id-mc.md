---
layout: wiki
title: "Create a Minecraft identifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('util-id-mc ' + (ID.mc('diamond_hoe')))
})
```

## What it does

Builds the identifier `minecraft:diamond_hoe`.
