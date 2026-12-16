---
layout: wiki
title: "Give a diamond hoe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a diamond block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:diamond_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.getInventory().isEmpty()) return
	player.give(Item.of('minecraft:diamond_hoe'))
	console.info('player-give ' + player.getInventory().count('minecraft:diamond_hoe'))
})
```

## What it does

Starts only when the player inventory is empty. It adds a diamond hoe and checks the resulting count. The test player received one hoe.

With two sticks selected, `give` put three apples in a separate slot. Keep a reference to the stack you pass in and check its remaining count. When only two apples fit, three of the original five stayed in that stack. A full inventory left the supplied diamond hoe untouched.
