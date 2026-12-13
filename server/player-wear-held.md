---
layout: wiki
title: "Apply held item wear"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a blue concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:blue_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  if (!player.getMainHandItem().isEmpty()) return
  player.setMainHandItem(Item.of('minecraft:diamond_hoe'))
  player.damageHeldItem()
  const one = player.getMainHandItem().getDamageValue()
  player.damageHeldItem('main_hand', 2)
  const three = player.getMainHandItem().getDamageValue()
  player.damageHeldItem('main_hand', 1, stack => console.info('Item broke'))
  const four = player.getMainHandItem().getDamageValue()
  player.setMainHandItem(Item.getEmpty())
  console.info('player-wear-held ' + ([one, three, four].join(' / ')))
})
```

## What it does

In Survival with an empty main hand, the script temporarily equips a diamond hoe. The three calls raised its damage to 1, 3 and 4 before removing it. The item did not break, so the callback was not exercised.
