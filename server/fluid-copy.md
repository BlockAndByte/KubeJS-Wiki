---
layout: wiki
title: "Copy a fluid stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const water = Fluid.water(250)
  const copy = water.copy(500)
  console.info('fluid-copy ' + (water.getAmount() + ' ' + copy.getAmount() + ' ' + copy.getId()))
})
```

## What it does

Copies a 250 mB water stack into a 500 mB stack. The original stays at 250 mB.
