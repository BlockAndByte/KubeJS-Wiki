---
title: Handle the drop key in a chest menu
topic_id: core.server.player-menu-thrown
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-thrown.example
section: Server scripts
related:
  - core.server.player-menu-shift-left-clicked
  - core.server.player-menu-shift-right-clicked
  - core.planned.chest-screen-delivery
  - core.server.player-chest
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a light gray terracotta with your main hand. Use the indicated action on the diamond hoe in the first slot. Read the result in the server log.

## Syntax

Assign a handler to `slot.thrown` for a drop action. Call `click.setHandled()` to stop later handlers for that input.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:light_gray_terracotta'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:light_gray_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:light_gray_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Player using the values below.
	// Title, rows, menu callback.
	event.player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Index, amount, simulate only.
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
			slot.thrown = click => {
				click.setHandled()
				console.info('player-menu-thrown ' + (click.type.name() + ' / ' + click.button))
			}
		})
	})
})
```

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `THROW / 0`.
