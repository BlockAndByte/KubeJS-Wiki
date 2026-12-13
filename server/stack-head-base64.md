---
layout: wiki
title: "Set a Base64 head profile"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const head = Item.playerHeadFromBase64('00000000-0000-4000-8000-000000000001', 'eyJ0ZXh0dXJlcyI6e319')
  console.info('stack-head-base64 ' + (head.id + ' / ' + head.toItemString().includes('name:"textures",value:"eyJ0ZXh0dXJlcyI6e319')))
})
```

## What it does

Builds a head from an explicit UUID and an encoded empty textures object. The log checks for a stored texture property. This example tests profile data only and supplies no usable skin.
