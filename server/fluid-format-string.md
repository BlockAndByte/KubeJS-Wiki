---
layout: wiki
title: "Parse a water ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const parsed = Fluid.ingredientOfString('minecraft:water')
  console.info('fluid-format-string ' + (parsed.isSuccess()))
})
```

## What it does

Parses the water ID and checks that the result succeeded.
