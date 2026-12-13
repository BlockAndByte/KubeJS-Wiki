---
layout: wiki
title: "Set a player head texture URL"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const head = Item.playerHeadFromUrl('https://textures.minecraft.net/texture/' + '0'.repeat(64))
  console.info('stack-head-url ' + (head.id + ' / ' + head.toItemString().includes('name:"textures",value:"eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6')))
})
```

## What it does

Builds a head from a placeholder Minecraft texture URL. The log checks for a stored texture property. This example tests profile data only and supplies no usable skin.
