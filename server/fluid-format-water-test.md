---
layout: wiki
title: "Test parsed water against lava"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const parsed = Fluid.ingredientOfString('minecraft:water')
  console.info('fluid-format-water-test ' + (parsed.getOrThrow().test(Fluid.water(500)) + ' / ' + parsed.getOrThrow().test(Fluid.lava(500))))
})
```

## What it does

The parsed ingredient accepts 500 mB of water and rejects the same amount of lava.
