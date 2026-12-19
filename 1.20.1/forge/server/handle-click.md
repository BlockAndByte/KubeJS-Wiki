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

The server listens for `menu`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/handle-click.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('menu', event => {
	const p = event.player

	// Stop fallback click handling.
	p.openChestGUI('Clicks', 1, gui => {
		// Stop fallback click handling.
		gui.button(0, 0, 'minecraft:diamond_hoe', 'Garden', e =>
			console.info('CORE1201 button ' + e.slot.item.hoverName.string + ' END')
		)
		// Stop fallback click handling.
		gui.slot(1, 0, slot => {
			slot.setItem(Item.of('minecraft:stick'))
			slot.setLeftClicked(e => console.info('CORE1201 wrong END'))
			slot.resetClickHandlers()
			function hit(e) {
				console.info('CORE1201 ' + e.type + '/' + e.button + ' END')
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
		gui.anyClicked = e => console.info('CORE1201 catch ' + e.slot.index + ' END')
		// Stop fallback click handling.
		gui.getSlot(2, 0).clicked('pickup', 0, e => e.setHandled(), false)
	})
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

Calling `setHandled()` inside a slot handler kept the click from reaching `gui.anyClicked`. An unhandled neighboring slot reached the fallback once. Resetting the handlers prevented the prior callback from running.
