---
title: Handle a right click in a chest menu
topic_id: core.server.player-menu-right-clicked
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-right-clicked.example
section: Server scripts
related:
  - core.server.player-menu-left-clicked
  - core.server.player-menu-middle-clicked
  - core.server.player-menu-shift-left-clicked
  - core.server.player-menu-shift-right-clicked
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an orange terracotta with your main hand. Use the indicated action on the diamond hoe in the first slot. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:orange_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Player using the values below.
	event.player.openChestGUI(Text.of('Garden'), 1, menu => {
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
			slot.rightClicked = click => {
				click.setHandled()
				console.info(
					'player-menu-right-clicked ' + (click.type.name() + ' / ' + click.button)
				)
			}
		})
	})
})
```

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `PICKUP / 1`.
