---
title: "Handle chest slot clicks"
topic_id: core.server.slot-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.slot-click.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('menu')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/slot-click.js`

The last argument to `slot.clicked` controls whether the slot handles the click automatically. With `true`, the menu skipped `gui.anyClicked`. With `false`, the menu ran that fallback unless the callback called `setHandled()`. A slot without a handler also reached the fallback.

| Click tested | Action | Button |
| --- | --- | --- |
| Left | `PICKUP` | 0 |
| Right | `PICKUP` | 1 |
| Middle | `CLONE` | 2 |
| Swap with first hotbar slot | `SWAP` | 0 |
| Drop one | `THROW` | 0 |
| Shift-left | `QUICK_MOVE` | 0 |
| Shift-right | `QUICK_MOVE` | 1 |
| Double | `PICKUP_ALL` | 0 |

## Syntax

`gui.getSlot(x, y).clicked(action, button, callback, autoHandle)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `2` | X coordinate. |
| `y` | `0` | Y coordinate. |
| `action` | `'pickup'` | Inventory action that the click handler listens for. |
| `button` | `0` | Button that triggers the action. |
| `callback` | `e => { … }` | Handles clicks matching the action and button. |
| `autoHandle` | `false` | Leaves the click unhandled until the callback calls `setHandled()`. Use `true` to handle it automatically. |

`gui.getSlot(x, y)` selects the slot. Compare the action type and button reported by its click handlers.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('menu', event => {
	// Open the menu for the sender.
	const p = event.player

	// Handle chest slot clicks.
	p.openChestGUI('Clicks', 1, gui => {
		// Handle chest slot clicks.
		gui.button(0, 0, 'minecraft:diamond_hoe', 'Garden', e =>
			console.info('button ' + e.slot.item.hoverName.string)
		)
		// Handle chest slot clicks.
		gui.slot(1, 0, slot => {
			slot.setItem(Item.of('minecraft:stick'))
			slot.setLeftClicked(e => console.info('wrong'))
			slot.resetClickHandlers()
			function hit(e) {
				console.info('' + e.type + '/' + e.button)
			}
			slot.setLeftClicked(hit)
			slot.setRightClicked(hit)
			slot.setMiddleClicked(hit)
			slot.setSwapped(hit)
			slot.setThrown(hit)
			slot.setShiftLeftClicked(hit)
			slot.setShiftRightClicked(hit)
			slot.setDoubleClicked(hit)
		})
		gui.anyClicked = e => console.info('catch ' + e.slot.index)
		// Handle chest slot clicks.
		gui.getSlot(2, 0).clicked('pickup', 0, e => e.setHandled(), false)
	})
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

To compare automatic handling, replace the slot 2 registration inside the menu callback with these two lines. Leave `gui.anyClicked` in place.

- `gui.getSlot(2, 0).clicked('pickup', 0, e => console.info('slot two'), true)` logs the click and stops it from reaching the fallback.
- `gui.getSlot(3, 0).clicked('pickup', 0, e => console.info('slot three'), false)` logs the click and lets the fallback log `catch 3`.

The last argument controls automatic handling. With `false`, the callback can still call `e.setHandled()` to stop the fallback.

On a custom chest slot, the left and right handlers received pickup buttons 0 and 1. The shift variants received quick-move buttons 0 and 1. The middle click used clone button 2. Swap, throw and double-click handlers also ran. The callback read the diamond hoe from slot 11, at column 2 and row 1 using zero-based coordinates. Resetting the slot removed its only handler.
