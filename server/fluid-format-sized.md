---
layout: wiki
title: "Parse a fluid amount"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const parsed = Fluid.sizedIngredientOfString('500x minecraft:water')
  console.info('fluid-format-sized ' + (parsed.isSuccess()))
})
```

## What it does

Parses `500x minecraft:water` successfully. The quantity is in millibuckets.
