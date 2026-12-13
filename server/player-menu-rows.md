---
layout: wiki
title: "Open a two-row inventory"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a red terracotta with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:red_terracotta', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
  const inventory = new Container['(int)'](18)
  player.openInventoryGUI(inventory, Text.of('Garden'), 2)
  console.info('player-menu-rows ' + (player.containerMenu.slots.size()))
})
```

## What it does

The 18-slot container opened a menu with 54 slots including the player inventory. The explicit `(int)` constructor selects the container size overload.

## Issues

> With a plain numeric constructor argument, Rhino tried to convert the number to an item stack. Use the explicit signature in the example.
