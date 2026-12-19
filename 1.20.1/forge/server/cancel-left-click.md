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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cancel-left-click.js`

```javascript
// Stop a left-click from breaking stone.
let blocked = true
let clicks = 0
// Pass the event filter and callback.
BlockEvents.leftClicked('minecraft:stone', event => {
	clicks++
	if (blocked) event.cancel()
})
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	const dir = Java.loadClass('net.minecraft.core.Direction').UP
	const start = Java.loadClass(
		'net.minecraft.network.protocol.game.ServerboundPlayerActionPacket$Action'
	).START_DESTROY_BLOCK
	const type = Java.loadClass('net.minecraft.world.level.GameType')

	// Pass the x, y and z coordinates.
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
	console.info('CORE1201 hits ' + [hit(true, 1), hit(false, 2), clicks].join('/') + ' END')
	p.gameMode.changeGameModeForPlayer(type.SURVIVAL)
})
```

## What it does

Canceling BlockEvents.leftClicked kept stone in place even in creative mode. A second click with cancellation disabled broke the block immediately.
