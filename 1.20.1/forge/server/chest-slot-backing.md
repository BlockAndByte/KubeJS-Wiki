---
title: "Link a chest slot to an inventory"
topic_id: core.server.chest-slot-backing
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-slot-backing.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/chest-slot-backing.js`

## Syntax

`slot.inventorySlot` selects the position in the backing inventory. It is independent of the visible menu index.

## Example

```javascript
// Link a chest slot to an inventory.
ServerEvents.loaded(event => {
	// Load the GUI layout class.
	const GUI = Java.loadClass('dev.latvian.mods.kubejs.gui.KubeJSGUI')
	// Load the chest menu class.
	const Menu = Java.loadClass('dev.latvian.mods.kubejs.gui.chest.ChestMenuData')
	// Load the container class.
	const Slots = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Link a chest slot to an inventory.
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
	// Link a chest slot to an inventory.
	const menu = new Menu(null, Text.of('Slots'), 2)
	// Link a chest slot to an inventory.
	const slot = menu.getSlot(0, 0)
	// Read the backing index.
	const index = slot.inventorySlot
	slot.setItem(Item.of('minecraft:apple'))
	slot.inventory = inv
	slot.inventorySlot = 9
	slot.setItem(Item.of('minecraft:diamond_hoe'))
	// Read the item in slot nine.
	const hoe = inv.getItem(9).id
	// Link a chest slot to an inventory.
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

Assign `slot.inventory` and set `slot.inventorySlot` to a zero-based index. With index 9, writes reached the tenth inventory slot and later inventory changes appeared in the menu. Resetting the index to `-1` exposed the original standalone item again.
