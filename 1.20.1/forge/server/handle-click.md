---
title: "Stop fallback click handling"
topic_id: core.server.handle-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-click.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('menu')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/handle-click.js`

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

`e.setHandled()`

Marks the click as processed. Compare this with the menu-wide fallback.

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('menu', event => {
	// Open the menu for the sender.
	const p = event.player

	// Stop fallback click handling.
	p.openChestGUI('Clicks', 1, gui => {
		// Stop fallback click handling.
		gui.button(0, 0, 'minecraft:diamond_hoe', 'Garden', e =>
			console.info('button ' + e.slot.item.hoverName.string)
		)
		// Stop fallback click handling.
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
		// Stop fallback click handling.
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

Calling `setHandled()` inside a slot handler kept the click from reaching `gui.anyClicked`. An unhandled neighboring slot reached the fallback once. Resetting the handlers prevented the prior callback from running.
