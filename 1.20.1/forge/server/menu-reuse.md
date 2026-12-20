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

After joining, send `Client.player.sendData('open')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/menu-reuse.js`

```javascript
// Refresh an open chest menu.
let seen = []
// The channel selects which messages reach this function.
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
		'identity ' +
			[first, a === b, active, b === c, c.slots.size()].join('/')
	)
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('close', event => {
	event.player.closeMenu()
	console.info('closed ' + seen.join('/'))
})
```

## What it does

Opening the same title and row count again changed the first slot from a stick to an apple on the same menu. Changing the row count created a different menu and ran the previous close callback. Calling sync on the chest menu data changed the state ID of the player inventory menu.
