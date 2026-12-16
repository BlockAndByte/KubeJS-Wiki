---
layout: wiki
title: "Add a button to a menu"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a pink terracotta with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:pink_terracotta', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.openChestGUI(Text.of('Garden'), 1, menu => {
		menu.slot(0, 0, slot => {
			slot.setItem(
				Item.of('minecraft:diamond_hoe', { 'minecraft:custom_name': { text: 'Harvest' } })
			)
			slot.setLeftClicked(click => player.tell('Harvest'))
		})
	})
	console.info(
		'player-menu-button ' + player.containerMenu.getSlot(0).getItem().getHoverName().getString()
	)
})
```

## What it does

Creates a named item in slot zero and registers a left-click handler. The server read back the name `Harvest`.

## Issues

> `menu.button` called a stack name setter that triggered `IncompatibleClassChangeError` in this build. Set the name while creating the item and use a slot click handler instead.
