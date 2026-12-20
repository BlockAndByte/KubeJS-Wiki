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

The server listens for `menu`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chest-button.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('menu', event => {
	const p = event.player

	// Handle a chest button.
	p.openChestGUI('Clicks', 1, gui => {
		// Handle a chest button.
		gui.button(0, 0, 'minecraft:diamond_hoe', 'Garden', e =>
			console.info('CORE1201 button ' + e.slot.item.hoverName.string + ' END')
		)
		// Handle a chest button.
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
		// Handle a chest button.
		gui.getSlot(2, 0).clicked('pickup', 0, e => e.setHandled(), false)
	})
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

Calling `gui.button` with the column, row, stack, display name and left-click callback registered a button. Clicking the diamond hoe returned its display name Garden in the callback. In a separate inventory callback, setting a stick through the click event also changed slot 1 in the backing inventory.
