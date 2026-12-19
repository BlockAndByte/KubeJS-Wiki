---
title: "Distinguish spawn checks from spawned entities"
topic_id: core.server.spawn-check-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.spawn-check-sides.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

The server listens for `prepare`, `jump`, `end`. The matching sender must send these messages to trigger the callbacks.

The test used the player name `ForgeAudit`.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/spawn-check-sides.js`

```javascript
// Distinguish spawn checks from spawned entities.
let check = 0,
	joined = 0,
	soil = 0
// Pass the event filter and callback.
EntityEvents.checkSpawn('minecraft:pig', event => check++)
// Pass the event filter and callback.
EntityEvents.spawned('minecraft:pig', event => joined++)
BlockEvents.farmlandTrampled(event => soil++)
function counts() {
	return [check, joined, soil].join('/')
}
// Pass the message channel and handler.
NetworkEvents.dataReceived('prepare', event => {
	const p = event.player
	const l = p.level

	event.server.runCommandSilent('gamerule doMobSpawning false')
	const pig = l.createEntity('minecraft:pig')
	// Pass the x, y and z coordinates.
	pig.setPosition(3.5, -59, 0.5)
	const type = Java.loadClass('net.minecraft.world.entity.MobSpawnType')
	const factory = Java.loadClass('net.minecraftforge.event.ForgeEventFactory')
	// Distinguish spawn checks from spawned entities.
	factory.onFinalizeSpawn(
		pig,
		l,
		l.getCurrentDifficultyAt(pig.blockPosition()),
		type.NATURAL,
		null,
		null
	)
	pig.setNoAi(true)
	l.addFreshEntity(pig)
	// Distinguish spawn checks from spawned entities.
	l.getBlock(0, -60, 0).set('minecraft:farmland')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('jump', event =>
	event.server.runCommandSilent('tp ForgeAudit 0.5 -53 0.5')
)
// Pass the message channel and handler.
NetworkEvents.dataReceived('end', event => {
	console.info(
		'CORE1201 server ' +
			counts() +
			'/' +
			// Distinguish spawn checks from spawned entities.
			event.player.level.getBlock(0, -60, 0).id +
			' END'
	)
})
```

## What it does

A pig passed a Forge spawn finalization check using the natural spawn type and was added to the world. `EntityEvents.checkSpawn` fired only on the server. `EntityEvents.spawned` ran once on each side. This test used an explicit spawn check.
