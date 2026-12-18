---
title: Give an item in hand
topic_id: core.server.player-give-hand
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-give-hand.example
section: Server scripts
related:
  - core.server.inventory-local-find-first
  - core.server.player-give
  - core.server.inventory-local-insert-any
  - core.server.inventory-check
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an iron block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:iron_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.mainHandItem.empty) return
	player.giveInHand(Item.of('minecraft:diamond_hoe'))
	console.info('player-give-hand ' + player.mainHandItem.id)
})
```

## What it does

Puts a diamond hoe in the main hand when it is empty. The check reads the equipped item back.

## Issues

> Keep the empty-hand check. With two sticks selected, calling `giveInHand` with three apples left five sticks and consumed the apples. Use [`player.give`](player-give.md) when the hand might be occupied.
