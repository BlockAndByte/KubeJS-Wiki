---
layout: wiki
title: "Format an RGBA value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const color = Color.rgba(12, 34, 56, 128)
  console.info('text-rgba ' + ([color.toString(), color.getArgb(), color.getRgb(), color.serialize()].join(' / ')))
})
```

## What it does

Reads the packed values, string and serialized color for alpha 128. The RGB string, packed ARGB and serialized color matched the alpha 255 test. Do not rely on this example to produce partial transparency.
