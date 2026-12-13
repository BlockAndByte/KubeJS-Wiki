---
layout: wiki
title: "Simulate inserting a stack"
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
  const rest = inv.insertItem(0, Item.of('minecraft:stick', 3), true)
  const empty = inv.isEmpty()
  const left = inv.insertItem(Item.of('minecraft:stick', 3), false)
  const count = inv.getStackInSlot(0).getCount()
  inv.extractItem(0, 3, false)
  console.info('inventory-insert ' + (rest.isEmpty() + ' / ' + empty + ' / ' + left.isEmpty() + ' / ' + count + ' / ' + inv.isEmpty()))
})
```

## What it does

Right-click a spare empty barrel. The simulated insertion returned no remainder and left the barrel empty. The real insertion put three sticks in slot zero. The example removed them again.

## Issues

> Calling `clear` with a stick filter on this barrel handler attempted to access slot 27. Its last valid slot is 26. The example uses `extractItem` on slot zero instead.
