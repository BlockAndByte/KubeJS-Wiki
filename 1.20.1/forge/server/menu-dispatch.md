---
title: "Control chest menu click order"
topic_id: core.server.menu-dispatch
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-dispatch.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/menu-dispatch.js`

## Syntax

`slot.clicked(type, button, callback, autoHandle)` registers one handler. The script dispatches test clicks directly.

## Example

```javascript
// Control chest menu click order.
ServerEvents.loaded(event => {
	// Load the chest menu class.
	const Menu = Java.loadClass('dev.latvian.mods.kubejs.gui.chest.ChestMenuData')
	// Control chest menu click order.
	const menu = new Menu(null, Text.of('Dispatch'), 1)
	// Control chest menu click order.
	const slot = menu.getSlot(0, 0)
	let calls = ''
	menu.anyClicked = e => {
		calls += 'g'
	}
	// Control chest menu click order.
	slot.clicked(
		'pickup',
		0,
		e => {
			calls += 'a'
		},
		false
	)
	// Control chest menu click order.
	slot.clicked(
		'pickup',
		0,
		e => {
			calls += 'b'
		},
		true
	)
	// Control chest menu click order.
	slot.clicked(
		'pickup',
		0,
		e => {
			calls += 'c'
		},
		false
	)
	// Control chest menu click order.
	slot.clicked(
		'pickup',
		1,
		e => {
			calls += 'd'
			e.setHandled()
		},
		false
	)
	// Control chest menu click order.
	menu.handleClick(-1, 'pickup', 0)
	// Control chest menu click order.
	menu.handleClick(menu.slots.length, 'pickup', 0)
	// Count callbacks outside the menu.
	const outside = calls.length
	// Control chest menu click order.
	menu.handleClick(0, 'pickup', 0)
	// Control chest menu click order.
	menu.handleClick(0, 'pickup', 1)
	// Control chest menu click order.
	menu.handleClick(0, 'quick_move', 0)
	// Control chest menu click order.
	menu.handleClick(1, 'pickup', 0)
	// Inspect registration order.
	const handlers = slot.clickHandlers
	console.info(
		'order ' +
			[
				outside,
				calls,
				handlers.get(3).button(),
				handlers.get(0).autoHandle(),
				handlers.get(1).autoHandle()
			].join('/')
	)
})
```

## What it does

`slot.clicked(type, button, callback, autoHandle)` processes matching callbacks in registration order. With `false`, another handler can run. Pass `true` or call `event.setHandled()` inside the callback to stop processing. Unhandled clicks reach `menu.anyClicked`. An index outside the slot array is ignored. These results come from dispatching clicks directly to a menu. A handler configured for right pickup matched button 1. It rejected a left pickup and a quick move with the same button. A copy using the same callback and settings compared equal.
