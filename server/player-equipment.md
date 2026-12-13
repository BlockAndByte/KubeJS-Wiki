---
layout: wiki
title: "Set entity equipment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Start with an empty inventory. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  if (!player.getInventory().isEmpty()) return
  player.setHeadArmorItem('minecraft:iron_helmet')
  player.setChestArmorItem('minecraft:iron_chestplate')
  player.setLegsArmorItem('minecraft:iron_leggings')
  player.setFeetArmorItem('minecraft:iron_boots')
  const result = [player.getHeadArmorItem().id, player.getChestArmorItem().id, player.getLegsArmorItem().id, player.getFeetArmorItem().id].join(' / ')
  player.setHeadArmorItem(Item.getEmpty())
  player.setChestArmorItem(Item.getEmpty())
  player.setLegsArmorItem(Item.getEmpty())
  player.setFeetArmorItem(Item.getEmpty())
  console.info('player-equipment ' + (result))
})
```

## What it does

With an empty inventory, temporarily equips a complete iron armor set. The script reads all four slots and removes the example armor before printing the IDs.
