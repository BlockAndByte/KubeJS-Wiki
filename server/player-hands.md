---
layout: wiki
title: "Equip an item in each hand"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Start with an empty inventory. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Get player from this event.
	const player = event.player
	if (!player.getInventory().isEmpty()) return
	player.setMainHandItem('minecraft:diamond_hoe')
	player.setOffHandItem('minecraft:stick')
	// Store the held item result in first.
	const first = player.getHeldItem('main_hand').id
	player.setHeldItem('main_hand', 'minecraft:iron_hoe')
	// Set the initial result value.
	const result = [first, player.getMainHandItem().id, player.getOffHandItem().id].join(' / ')
	player.setItemInHand('main_hand', Item.getEmpty())
	player.setItemInHand('off_hand', Item.getEmpty())
	console.info('player-hands ' + result)
})
```

## What it does

Starts with an empty inventory. The main hand held a diamond hoe and then an iron hoe. The offhand kept the stick. The script empties both hands at the end.
