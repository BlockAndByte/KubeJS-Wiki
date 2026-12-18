---
title: Handle a hotbar swap in a chest menu
topic_id: core.server.player-menu-swapped
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-swapped.example
section: Server scripts
related:
  - core.server.player-menu-slots
  - core.server.player-menu-double-clicked
  - core.server.player-menu-left-clicked
  - core.server.player-menu-middle-clicked
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a cyan terracotta with your main hand. Use the indicated action on the diamond hoe in the first slot. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:cyan_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Player using the values below.
	event.player.openChestGUI(Text.of('Garden'), 1, menu => {
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
			slot.swapped = click => {
				click.setHandled()
				console.info('player-menu-swapped ' + (click.type.name() + ' / ' + click.button))
			}
		})
	})
})
```

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `SWAP / 1`.
