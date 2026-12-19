---
title: "Choose a chest menu row count"
topic_id: core.server.menu-row-range
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-row-range.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

The server listens for `open`, `close`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/menu-row-range.js`

```javascript
// Choose a chest menu row count.
let seen = []
// Pass the message channel and handler.
NetworkEvents.dataReceived('open', event => {
	const p = event.player

	function show(label, n, item) {
		// Choose a chest menu row count.
		p.openChestGUI(label, n, gui => {
			// Choose a chest menu row count.
			gui.slot(0, 0, slot => slot.setItem(Item.of(item)))
			gui.closed = () => seen.push(item)
		})
		return p.containerMenu
	}
	// Choose a chest menu row count.
	const a = show('Tools', 0, 'minecraft:stick')
	const first = a.slots.size()
	// Choose a chest menu row count.
	const b = show('Tools', 1, 'minecraft:apple')
	const active = b.getSlot(0).getItem().id
	// Choose a chest menu row count.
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

A request for zero rows opened one row and a request for nine opened six. The menus had 45 and 90 slots respectively, including 36 player inventory positions.
