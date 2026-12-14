---
layout: wiki
title: "Preview a slot insertion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
  const inventory = new Container['(int)'](9)
  inventory.setStackInSlot(2, Item.of('3x minecraft:diamond'))
  inventory.setStackInSlot(5, Item.of('minecraft:stick'))
  const rest = inventory.insertItem(2, Item.of('64x minecraft:diamond'), true)
  console.info('inventory-local-simulate-insert ' + (rest.getCount() + ' / ' + inventory.getStackInSlot(2).getCount()))
})
```

## What it does

This example uses a temporary nine-slot container. With three diamonds already present, simulating 64 more leaves a remainder of three. The original slot still holds three.
