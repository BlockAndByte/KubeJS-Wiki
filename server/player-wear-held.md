---
layout: wiki
title: "Apply held item wear"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a blue concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:blue_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.getMainHandItem().isEmpty()) return
	player.setMainHandItem(Item.of('minecraft:diamond_hoe'))
	player.damageHeldItem()
	// Store the damage value result in one.
	const one = player.getMainHandItem().getDamageValue()
	player.damageHeldItem('main_hand', 2)
	// Store the damage value result in three.
	const three = player.getMainHandItem().getDamageValue()
	player.damageHeldItem('main_hand', 1, stack => console.info('Item broke'))
	// Store the damage value result in four.
	const four = player.getMainHandItem().getDamageValue()
	player.setMainHandItem(Item.getEmpty())
	console.info('player-wear-held ' + [one, three, four].join(' / '))
})
```

## What it does

In Survival with an empty main hand, the script temporarily equips a diamond hoe. The three calls raised its damage to 1, 3 and 4 before removing it. The item did not break, so the callback was not exercised.
