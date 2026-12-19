---
title: "Read the menu layout for ten slots"
topic_id: core.server.gui-inventory-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.gui-inventory-size.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/gui-inventory-size.js`

```javascript
// Read the menu layout for ten slots.
ServerEvents.loaded(event => {
	const GUI = Java.loadClass('dev.latvian.mods.kubejs.gui.KubeJSGUI')
	const Menu = Java.loadClass('dev.latvian.mods.kubejs.gui.chest.ChestMenuData')
	const Slots = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Read the menu layout for ten slots.
	const inv = new Slots(
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty,
		Item.empty
	)
	const shape = new GUI()
	const size = () =>
		[
			shape.width,
			shape.height,
			shape.inventoryWidth,
			shape.inventoryHeight,
			shape.inventoryLabelX,
			shape.inventoryLabelY,
			shape.playerSlotsX,
			shape.playerSlotsY
		].join('/')
	console.info('CORE1201 default ' + size() + ' END')
	shape.setInventory(inv)
	console.info('CORE1201 bound ' + size() + ' END')
	// Read the menu layout for ten slots.
	const menu = new Menu(null, Text.of('Slots'), 2)
	// Read the menu layout for ten slots.
	const slot = menu.getSlot(0, 0)
	const index = slot.inventorySlot
	slot.setItem(Item.of('minecraft:apple'))
	slot.inventory = inv
	slot.inventorySlot = 9
	slot.setItem(Item.of('minecraft:diamond_hoe'))
	const hoe = inv.getItem(9).id
	// Read the menu layout for ten slots.
	inv.setItem(9, Item.of('minecraft:stick'))
	const shown = slot.getItem().id
	slot.inventorySlot = -1
	console.info(
		'CORE1201 backing ' + [index, hoe, shown, slot.getItem().id].join('/') + ' END'
	)
})
```

## What it does

`gui.setInventory(inv)` with ten explicit empty stacks gave a nine-column, two-row layout. The GUI measured 176 by 150, `inventoryLabelY` was 56 and the player slot origin was (8, 103). These values describe the menu data.
