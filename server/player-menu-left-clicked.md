---
layout: wiki
title: "Handle a left click in a chest menu"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a yellow terracotta with your main hand. Use the indicated action on the diamond hoe in the first slot. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:yellow_terracotta', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Player using the values below.
	event.player.openChestGUI(Text.of('Garden'), 1, menu => {
		menu.slot(0, 0, slot => {
			slot.setItem(Item.of('minecraft:diamond_hoe'))
			slot.setLeftClicked(click => {
				click.setHandled()
				console.info(
					'player-menu-left-clicked ' + (click.type.name() + ' / ' + click.button)
				)
			})
		})
	})
})
```

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `PICKUP / 0`.

Matching slot handlers run in registration order. `click.setHandled()` or automatic handling stops later handlers and the `anyClicked` fallback. `resetClickHandlers()` removes the slot handlers and leaves the fallback in place.
