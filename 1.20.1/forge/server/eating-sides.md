---
title: "Choose where to listen for eating"
topic_id: core.server.eating-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.eating-sides.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('give')` once from a client tick handler. Use the food until the player finishes eating, then send `check`.

`kubejs/server_scripts/eating-sides.js`

The setup replaces the held item, sets hunger to 10, disables mob spawning and changes the difficulty to Normal. Use a disposable world.

## Syntax

`ItemEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:apple'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.rightClicked` fires. |

`event.server.runCommandSilent('gamerule doMobSpawning false')`

## Example

```javascript
// Choose where to listen for eating.
let clicks = 0,
	eats = 0
// The first argument selects the item. The function handles matching events.
ItemEvents.rightClicked('minecraft:apple', event => clicks++)
// The first argument selects the item. The function handles matching events.
ItemEvents.foodEaten('minecraft:apple', event => eats++)
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('give', event => {
	// Set up the player who sent the request.
	const p = event.player

	event.server.runCommandSilent('gamerule doMobSpawning false')
	event.server.runCommandSilent('difficulty normal')
	p.foodData.foodLevel = 10
	// Select the hand and give it the specified stack.
	p.setItemInHand(
		Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND,
		// Build a stack from the item and the requested count.
		Item.of('minecraft:apple', 2)
	)
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('check', event => {
	// Read the sender after eating.
	const p = event.player
	console.info(
		'server ' +
			[clicks > 0, eats, p.mainHandItem.count, p.foodData.foodLevel].join('/')
	)
})
```

## What it does

A player used an apple with 10 hunger points and two apples in hand. `ItemEvents.rightClicked` and `ItemEvents.foodEaten` reached both sides, with one completed eating callback per side. Both sides ended at 14 hunger points with one apple. Apply shared inventory changes on the server to avoid counting the same action twice.
