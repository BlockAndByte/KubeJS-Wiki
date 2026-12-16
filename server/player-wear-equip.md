---
layout: wiki
title: "Apply helmet wear"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a yellow concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:yellow_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.getHeadArmorItem().isEmpty()) return
	player.setHeadArmorItem(Item.of('minecraft:iron_helmet'))
	player.damageEquipment('head')
	// Store the damage value result in one.
	const one = player.getHeadArmorItem().getDamageValue()
	player.damageEquipment('head', 2)
	// Store the damage value result in three.
	const three = player.getHeadArmorItem().getDamageValue()
	player.damageEquipment('head', 1, stack => console.info('Item broke'))
	// Store the damage value result in four.
	const four = player.getHeadArmorItem().getDamageValue()
	player.setHeadArmorItem(Item.getEmpty())
	console.info('player-wear-equip ' + [one, three, four].join(' / '))
})
```

## What it does

In Survival with an empty helmet slot, the script temporarily equips an iron helmet. The three calls raised its damage to 1, 3 and 4 before removing it. The item did not break, so the callback was not exercised.
