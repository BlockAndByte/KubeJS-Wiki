---
title: "Refresh an open chest menu"
topic_id: core.server.menu-reuse
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-reuse.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

The server listens for `open`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/menu-reuse.js`

```javascript
// Refresh an open chest menu.
let seen = []
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player

	function show(label, n, item) {
		// Refresh an open chest menu.
		p.openChestGUI(label, n, gui => {
			// Refresh an open chest menu.
			gui.slot(0, 0, slot => slot.setItem(Item.of(item)))
			gui.closed = () => seen.push(item)
		})
		return p.containerMenu
	}
	// Refresh an open chest menu.
	const a = show('Tools', 0, 'minecraft:stick')
	const first = a.slots.size()
	// Refresh an open chest menu.
	const b = show('Tools', 1, 'minecraft:apple')
	const active = b.getSlot(0).getItem().id
	// Refresh an open chest menu.
	const c = show('Tools', 9, 'minecraft:diamond_hoe')
	console.info(
		'CORE1201 identity ' +
			[first, a === b, active, b === c, c.slots.size()].join('/') +
			' END'
	)
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('close', event => {
	event.player.closeMenu()
	console.info('CORE1201 closed ' + seen.join('/') + ' END')
})
```

## What it does

Opening the same title and row count again changed the first slot from a stick to an apple on the same menu. Changing the row count created a different menu and ran the previous close callback. Calling sync on the chest menu data changed the state ID of the player inventory menu.
