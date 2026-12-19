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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chest-slot-backing.js`

```javascript
// Link a chest slot to an inventory.
ServerEvents.loaded(event => {
	const GUI = Java.loadClass('dev.latvian.mods.kubejs.gui.KubeJSGUI')
	const Menu = Java.loadClass('dev.latvian.mods.kubejs.gui.chest.ChestMenuData')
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
	// Link a chest slot to an inventory.
	const menu = new Menu(null, Text.of('Slots'), 2)
	// Link a chest slot to an inventory.
	const slot = menu.getSlot(0, 0)
	const index = slot.inventorySlot
	slot.setItem(Item.of('minecraft:apple'))
	slot.inventory = inv
	slot.inventorySlot = 9
	slot.setItem(Item.of('minecraft:diamond_hoe'))
	const hoe = inv.getItem(9).id
	// Link a chest slot to an inventory.
	inv.setItem(9, Item.of('minecraft:stick'))
	const shown = slot.getItem().id
	slot.inventorySlot = -1
	console.info(
		'CORE1201 backing ' + [index, hoe, shown, slot.getItem().id].join('/') + ' END'
	)
})
```

## What it does

Assign `slot.inventory` and set `slot.inventorySlot` to a zero-based index. With index 9, writes reached the tenth inventory slot and later inventory changes appeared in the menu. Resetting the index to `-1` exposed the original standalone item again.
