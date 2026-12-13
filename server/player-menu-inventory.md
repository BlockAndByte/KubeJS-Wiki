---
layout: wiki
title: "Open an inventory menu"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a white terracotta with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:white_terracotta', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
  const inventory = new Container['(int)'](9)
  player.openInventoryGUI(inventory, Text.of('Garden'))
  console.info('player-menu-inventory ' + (player.containerMenu.slots.size()))
})
```

## What it does

With a nine-slot container the server opened a menu with 45 slots, including 36 player slots. The explicit `(int)` constructor selects the container size overload.

## Issues

> With a plain numeric constructor argument, Rhino tried to convert the number to an item stack. Use the explicit signature in the example.
