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

`kubejs/server_scripts/gui-inventory-size.js`

## Syntax

`gui.setInventory(inv)` sizes the layout from the supplied container. The example starts with ten explicit slots.

## Example

```javascript
// Read the menu layout for ten slots.
ServerEvents.loaded(event => {
	// Load the GUI layout class.
	const GUI = Java.loadClass('dev.latvian.mods.kubejs.gui.KubeJSGUI')
	// Load the chest menu class.
	const Menu = Java.loadClass('dev.latvian.mods.kubejs.gui.chest.ChestMenuData')
	// Load the container class.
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
	// Prepare a layout to measure.
	const shape = new GUI()
	// Collect layout dimensions.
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
	console.info('default ' + size())
	shape.setInventory(inv)
	console.info('bound ' + size())
	// Read the menu layout for ten slots.
	const menu = new Menu(null, Text.of('Slots'), 2)
	// Read the menu layout for ten slots.
	const slot = menu.getSlot(0, 0)
	// Read the backing index.
	const index = slot.inventorySlot
	slot.setItem(Item.of('minecraft:apple'))
	slot.inventory = inv
	slot.inventorySlot = 9
	slot.setItem(Item.of('minecraft:diamond_hoe'))
	// Read the item in slot nine.
	const hoe = inv.getItem(9).id
	// Read the menu layout for ten slots.
	inv.setItem(9, Item.of('minecraft:stick'))
	// Compare it with the visible item.
	const shown = slot.getItem().id
	slot.inventorySlot = -1
	console.info(
		'backing ' + [index, hoe, shown, slot.getItem().id].join('/')
	)
})
```

## What it does

`gui.setInventory(inv)` with ten explicit empty stacks gave a nine-column, two-row layout. The GUI measured 176 by 150, `inventoryLabelY` was 56 and the player slot origin was (8, 103). These values describe the menu data.
