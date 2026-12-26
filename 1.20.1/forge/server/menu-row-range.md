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

After joining, send `Client.player.sendData('open')` once from a client tick handler. Use the same method for `close`, allowing each step to finish.

`kubejs/server_scripts/menu-row-range.js`

## Syntax

`p.openChestGUI(title, rows, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `label` | Title displayed to the player. |
| `rows` | `n` | Number of slot rows in the inventory. |
| `callback` | `gui => { … }` | Configures the slots in the chest menu. |

`p.openChestGUI(title, rows, callback)` takes the requested number of rows second. The slot count includes the player inventory.

## Example

```javascript
// Choose a chest menu row count.
let seen = []
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('open', event => {
	// Use the player requesting the menu.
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
	// Count slots after the zero-row request.
	const first = a.slots.size()
	// Choose a chest menu row count.
	const b = show('Tools', 1, 'minecraft:apple')
	// Check which icon the next call installed.
	const active = b.getSlot(0).getItem().id
	// Choose a chest menu row count.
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

A request for zero rows opened one row and a request for nine opened six. The menus had 45 and 90 slots respectively, including 36 player inventory positions.
