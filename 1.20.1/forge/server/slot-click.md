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

The server listens for `menu`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/slot-click.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('menu', event => {
	const p = event.player

	// Handle chest slot clicks.
	p.openChestGUI('Clicks', 1, gui => {
		// Handle chest slot clicks.
		gui.button(0, 0, 'minecraft:diamond_hoe', 'Garden', e =>
			console.info('CORE1201 button ' + e.slot.item.hoverName.string + ' END')
		)
		// Handle chest slot clicks.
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
		// Handle chest slot clicks.
		gui.getSlot(2, 0).clicked('pickup', 0, e => e.setHandled(), false)
	})
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => event.player.closeMenu())
```

## What it does

On a custom chest slot, the left and right handlers received pickup buttons 0 and 1. The shift variants received quick-move buttons 0 and 1. The middle click used clone button 2. Swap, throw and double-click handlers also ran. The callback read the diamond hoe from slot 11, at column 2 and row 1 using zero-based coordinates. Resetting the slot removed its only handler.
