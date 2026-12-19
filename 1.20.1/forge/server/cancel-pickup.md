---
title: "Prevent item pickup"
topic_id: core.server.cancel-pickup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-pickup.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The server listens for `begin`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cancel-pickup.js`

```javascript
// Prevent item pickup.
let mode = ''
let calls = []
// Pass the event filter and callback.
ItemEvents.dropped('minecraft:diamond', event => {
	calls.push('drop')
	if (mode === 'drop') event.cancel()
})
// Pass the event filter and callback.
ItemEvents.canPickUp('minecraft:diamond', event => {
	calls.push('touch')
	if (mode === 'touch') event.cancel()
})
// Pass the event filter and callback.
ItemEvents.pickedUp('minecraft:diamond', event => calls.push('got'))
// Pass the message channel and handler.
NetworkEvents.dataReceived('begin', event => {
	const l = event.server.overworld()
	const p = event.player
	const inv = p.getInventory()

	// Pass the x, y and z coordinates.
	p.setPosition(0, 80, 0)
	const diamond = Item.of('minecraft:diamond').item
	function toss(block) {
		mode = block
		// Pass the hand and item stack.
		p.setItemInHand(
			Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND,
			Item.of('minecraft:diamond')
		)
		const ok = p.drop(false)
		const found = l
			// Prevent item pickup.
			.getEntities(null, p.boundingBox.inflate(4))
			.filter(e => e.type === 'minecraft:item')
		console.info(
			'CORE1201 toss ' + [ok, inv.countItem(diamond), found.length].join('/') + ' END'
		)
		if (block === 'drop') found.forEach(e => e.discard())
		return found[0]
	}
	toss('drop')

	const item = toss('allow')
	function touch(block) {
		mode = block
		item.setNoPickUpDelay()
		item.playerTouch(p)
		console.info(
			'CORE1201 touch ' + [item.isRemoved(), inv.countItem(diamond)].join('/') + ' END'
		)
	}
	touch('touch')
	touch('allow')
	console.info('CORE1201 calls ' + calls.join('/') + ' END')
})
```

## What it does

Canceling ItemEvents.canPickUp kept the diamond entity in the world and the inventory empty. Allowing a second pickup removed the entity, gave the player one diamond and fired ItemEvents.pickedUp.
