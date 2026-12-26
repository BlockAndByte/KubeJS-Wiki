---
title: "Handle a chest button"
topic_id: core.server.chest-button
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-button.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('menu')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/chest-button.js`

## Syntax

`gui.button(x, y, stack, label, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | X coordinate. |
| `y` | `0` | Y coordinate. |
| `stack` | `'minecraft:diamond_hoe'` | Item stack to use. |
| `label` | `'Garden'` | Text displayed on the button. |
| `callback` | `e => { … }` | Handles activation of this button. |

`gui.button(x, y, stack, label, callback)` configures the icon, caption and left-click action at a zero-based column and row.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('menu', event => {
	// Open the menu for the sender.
	const p = event.player

	// Handle a chest button.
	p.openChestGUI('Clicks', 1, gui => {
		// Handle a chest button.
		gui.button(0, 0, 'minecraft:diamond_hoe', 'Garden', e =>
			console.info('button ' + e.slot.item.hoverName.string)
		)
		// Handle a chest button.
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
		// Handle a chest button.
		gui.getSlot(2, 0).clicked('pickup', 0, e => e.setHandled(), false)
	})
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

Calling `gui.button` with the column, row, stack, display name and left-click callback registered a button. Clicking the diamond hoe returned its display name Garden in the callback. In a separate inventory callback, setting a stick through the click event also changed slot 1 in the backing inventory.
