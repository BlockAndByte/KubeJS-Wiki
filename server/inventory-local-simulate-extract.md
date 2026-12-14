---
layout: wiki
title: "Preview an extraction"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
  const inventory = new Container['(int)'](9)
  inventory.setStackInSlot(2, Item.of('3x minecraft:diamond'))
  inventory.setStackInSlot(5, Item.of('minecraft:stick'))
  const taken = inventory.extractItem(2, 2, true)
  console.info('inventory-local-simulate-extract ' + (taken.getCount() + ' / ' + inventory.getStackInSlot(2).getCount()))
})
```

## What it does

This example uses a temporary nine-slot container. The simulated extraction returns two diamonds. The original stack still holds three.
