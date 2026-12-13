---
layout: wiki
title: "Simulate removing an item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:barrel', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const inv = block.getInventory()
  if (!inv.isEmpty()) return
  inv.insertItem(0, Item.of('minecraft:stick', 3), false)
  const before = inv.extractItem(0, 1, true)
  const count = inv.count()
  const removed = inv.extractItem(0, 1, false)
  const after = inv.count()
  inv.extractItem(0, 2, false)
  console.info('inventory-extract ' + (before.getCount() + ' / ' + count + ' / ' + removed.getCount() + ' / ' + after + ' / ' + inv.isEmpty()))
})
```

## What it does

Starts with an empty barrel and inserts three sticks. Simulating extraction returns one stick but leaves three. The actual extraction leaves two, which the script removes at the end.

## Issues

> Direct `setStackInSlot` calls threw an error on the tested barrel handler. Use `insertItem` and `extractItem` here.
