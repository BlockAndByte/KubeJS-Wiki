---
title: "Check a canceled item drop"
topic_id: core.server.cancel-toss
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-toss.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('begin')` once from a client tick handler.

`kubejs/server_scripts/cancel-toss.js`

```javascript
// Check a canceled item drop.
let mode = ''
let calls = []
// The first argument selects the item. The function handles matching events.
ItemEvents.dropped('minecraft:diamond', event => {
	calls.push('drop')
	if (mode === 'drop') event.cancel()
})
// The first argument selects the item. The function handles matching events.
ItemEvents.canPickUp('minecraft:diamond', event => {
	calls.push('touch')
	if (mode === 'touch') event.cancel()
})
// The first argument selects the item. The function handles matching events.
ItemEvents.pickedUp('minecraft:diamond', event => calls.push('got'))
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('begin', event => {
	const l = event.server.overworld()
	const p = event.player
	const inv = p.getInventory()

	// Move to the given X, Y and Z coordinates. Y sets the height.
	p.setPosition(0, 80, 0)
	const diamond = Item.of('minecraft:diamond').item
	function toss(block) {
		mode = block
		// Select the hand and give it the specified stack.
		p.setItemInHand(
			Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND,
			Item.of('minecraft:diamond')
		)
		const ok = p.drop(false)
		const found = l
			// Check a canceled item drop.
			.getEntities(null, p.boundingBox.inflate(4))
			.filter(e => e.type === 'minecraft:item')
		console.info(
			'toss ' + [ok, inv.countItem(diamond), found.length].join('/')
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
			'touch ' + [item.isRemoved(), inv.countItem(diamond)].join('/')
		)
	}
	touch('touch')
	touch('allow')
	console.info('calls ' + calls.join('/'))
})
```

## What it does

ItemEvents.dropped ran when the player threw a diamond from their hand.

## Issues

Calling event.cancel() still left one diamond entity in the world and none in the inventory. Do not rely on this handler to keep a thrown item in the player's hand.
