---
title: Handle a left click in a chest menu
topic_id: core.server.player-menu-left-clicked
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu-left-clicked.example
section: Server scripts
related:
  - core.server.player-menu-double-clicked
  - core.server.player-menu-swapped
  - core.server.player-menu-middle-clicked
  - core.server.player-menu-right-clicked
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a yellow terracotta with your main hand. Use the indicated action on the diamond hoe in the first slot. Read the result in the server log.

## Syntax

`click.setHandled()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:yellow_terracotta'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Assign a handler to `slot.leftClicked` for a left click. Call `click.setHandled()` to stop later handlers for that input.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:yellow_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:yellow_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Player using the values below.
	// Title, rows, menu callback.
	event.player.openChestGUI(Text.of('Garden'), 1, menu => {
		// Index, amount, simulate only.
		menu.slot(0, 0, slot => {
			slot.item = Item.of('minecraft:diamond_hoe')
			slot.leftClicked = click => {
				click.setHandled()
				console.info(
					'player-menu-left-clicked ' + (click.type.name() + ' / ' + click.button)
				)
			}
		})
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The callback marks the input as handled and logs the action and button number. Dispatching the input through the server menu produced `PICKUP / 0`.

Matching slot handlers run in registration order. `click.setHandled()` or automatic handling stops later handlers and the `anyClicked` fallback. `resetClickHandlers()` removes the slot handlers and leaves the fallback in place.
