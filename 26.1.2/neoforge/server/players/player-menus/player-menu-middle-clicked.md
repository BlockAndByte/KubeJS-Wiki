---
title: Handle a middle click in a chest menu
topic_id: core.server.player-menu-middle-clicked
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-middle-clicked.example
section: Server scripts
related:
  - core.server.player-menu-swapped
  - core.server.player-menu-left-clicked
  - core.server.player-menu-right-clicked
  - core.server.player-menu-shift-left-clicked
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a lime terracotta with your main hand. Use the indicated action on the diamond hoe in the first slot. Read the result in the server log.

```javascript
// Match minecraft:lime_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:lime_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Player using the values below.
	// Title, rows, menu callback.
	event.player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Index, amount, simulate only.
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
			slot.middleClicked = click => {
				click.setHandled()
				console.info(
					'player-menu-middle-clicked ' + (click.type.name() + ' / ' + click.button)
				)
			}
		})
	})
})
```

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `CLONE / 2`.
