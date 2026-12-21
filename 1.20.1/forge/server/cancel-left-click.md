---
title: "Stop a left-click from breaking stone"
topic_id: core.server.cancel-left-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-left-click.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-left-click.js`

## Syntax

`BlockEvents.leftClicked(id, callback)` intercepts the start of breaking stone. The Forge test player uses Creative mode.

## Example

```javascript
// Stop a left-click from breaking stone.
let blocked = true
let clicks = 0
// The first argument selects the block. The function handles matching events.
BlockEvents.leftClicked('minecraft:stone', event => {
	clicks++
	if (blocked) event.cancel()
})
// Compare two break attempts.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	// Get the Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	// Target the top face.
	const dir = Java.loadClass('net.minecraft.core.Direction').UP
	// Select the start of the break action.
	const start = Java.loadClass(
		'net.minecraft.network.protocol.game.ServerboundPlayerActionPacket$Action'
	).START_DESTROY_BLOCK
	// Load available game modes.
	const type = Java.loadClass('net.minecraft.world.level.GameType')

	// Move to the given X, Y and Z coordinates. Y sets the height.
	p.setPosition(2, 80, 0)
	p.gameMode.changeGameModeForPlayer(type.CREATIVE)
	// Stop a left-click from breaking stone.
	const stone = l.getBlock(0, 79, 0)
	stone.set('minecraft:stone')
	function hit(stop, n) {
		blocked = stop
		// Stop a left-click from breaking stone.
		p.gameMode.handleBlockBreakAction(stone.pos, start, dir, 320, n)
		// Stop a left-click from breaking stone.
		return l.getBlock(0, 79, 0).id
	}
	// Stop a left-click from breaking stone.
	console.info('hits ' + [hit(true, 1), hit(false, 2), clicks].join('/'))
	p.gameMode.changeGameModeForPlayer(type.SURVIVAL)
})
```

## What it does

Canceling BlockEvents.leftClicked kept stone in place even in creative mode. A second click with cancellation disabled broke the block immediately.
