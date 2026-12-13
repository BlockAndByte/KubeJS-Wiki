---
layout: wiki
title: "Create a head from a skin hash"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const head = Item.playerHeadFromSkinHash('0'.repeat(64))
  console.info('stack-head-hash ' + (head.id + ' / ' + head.toItemString().includes('name:"textures",value:"eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6')))
})
```

## What it does

Builds a head from a 64-character placeholder hash. The log checks for a stored texture property. This example tests profile data only and supplies no usable skin.
