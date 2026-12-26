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

**The cook message replaces the block two blocks east of the player with a furnace.** Use only one copy of this shared server script. It logs the server side. The client comparison below used a separate listener.

## Syntax

`ItemEvents.smelted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:iron_ingot'` | Item produced by the recipe that triggers this listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.smelted` fires. |

The target is `minecraft:iron_ingot`. The callback increments the matching server counter. The `end` message logs the crafted count, smelted count and inventory ingot count in that order.

## Example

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
	// Access the player who sent the craft message.
	const p = event.player

	p.inventoryMenu.getSlot(1).set(Item.of('minecraft:flint'))
	p.inventoryMenu.getSlot(2).set(Item.of('minecraft:iron_ingot'))
	p.inventoryMenu.broadcastFullState()
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('cook', event => {
	// Use the player who requested the furnace.
	const p = event.player
	console.info(
		'tools ' +
			p.getInventory().countItem(Item.of('minecraft:flint_and_steel').item)
	)

	// Choose the block two blocks east of the player.
	const pos = p.blockPosition().east(2)
	// Choose where to handle a smelted result.
	p.level.getBlock(pos.x, pos.y, pos.z).set('minecraft:furnace')
	// Read the new furnace block entity.
	const be = p.level.getBlockEntity(pos)
	// Choose where to handle a smelted result.
	be.setItem(0, Item.of('minecraft:raw_iron'))
	// Choose where to handle a smelted result.
	be.setItem(1, Item.of('minecraft:coal'))
	p.openMenu(be)
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('end', event => {
	// Report the final inventory of the player who sent the end message.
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
