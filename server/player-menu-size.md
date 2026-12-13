---
layout: wiki
title: "Set inventory menu dimensions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a blue terracotta with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:blue_terracotta', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
  const inventory = new Container['(int)'](18)
  player.openInventoryGUI(inventory, Text.of('Garden'), 9, 2)
  console.info('player-menu-size ' + (player.containerMenu.slots.size()))
})
```

## What it does

A width of 9 and height of 2 opened a 54-slot menu including 36 player slots. The explicit `(int)` constructor selects the container size overload.

## Issues

> With a plain numeric constructor argument, Rhino tried to convert the number to an item stack. Use the explicit signature in the example.
