---
title: "Choose where to handle a smelted result"
topic_id: core.server.smelting-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.smelting-sides.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. This can replace items in the inventory.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('craft')` once from a client tick handler. Take the crafting output before sending `cook`. Wait for the furnace output, take it and send `end`.

`kubejs/server_scripts/smelting-sides.js`

```javascript
// Choose where to handle a smelted result.
let crafted = 0,
	smelted = 0
// The first argument selects the item. The function handles matching events.
ItemEvents.crafted('minecraft:flint_and_steel', event => crafted++)
// The first argument selects the item. The function handles matching events.
ItemEvents.smelted('minecraft:iron_ingot', event => smelted++)
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('craft', event => {
	const p = event.player

	p.inventoryMenu.getSlot(1).set(Item.of('minecraft:flint'))
	p.inventoryMenu.getSlot(2).set(Item.of('minecraft:iron_ingot'))
	p.inventoryMenu.broadcastFullState()
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('cook', event => {
	const p = event.player
	console.info(
		'tools ' +
			p.getInventory().countItem(Item.of('minecraft:flint_and_steel').item)
	)

	const pos = p.blockPosition().east(2)
	// Choose where to handle a smelted result.
	p.level.getBlock(pos.x, pos.y, pos.z).set('minecraft:furnace')
	const be = p.level.getBlockEntity(pos)
	// Choose where to handle a smelted result.
	be.setItem(0, Item.of('minecraft:raw_iron'))
	// Choose where to handle a smelted result.
	be.setItem(1, Item.of('minecraft:coal'))
	p.openMenu(be)
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('end', event => {
	const p = event.player
	console.info(
		'server ' +
			[
				crafted,
				smelted,
				p.getInventory().countItem(Item.of('minecraft:iron_ingot').item)
			].join('/')
	)
	p.closeMenu()
})
```

## What it does

The furnace output slot was initially empty. After the raw iron finished smelting, quick-moving the iron ingot triggered `ItemEvents.smelted` once on both the server and the client. Each side counted one ingot.
