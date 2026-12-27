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

## Syntax

`click.setHandled()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lime_terracotta'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Assign a handler to `slot.middleClicked` for a middle click. Call `click.setHandled()` to stop later handlers for that input.

The example reads `event.hand` from the callback parameter.

## Example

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

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `CLONE / 2`.
