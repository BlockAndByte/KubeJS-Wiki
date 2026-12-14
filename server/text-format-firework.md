---
layout: wiki
title: "Read the firework color value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const tint = Color.rgba(12, 34, 56, 128)
  console.info('text-format-firework ' + (tint.getFireworkRGB()))
})
```

## What it does

Returns `795192` for this color. Use the exact capitalization `getFireworkRGB()`.
