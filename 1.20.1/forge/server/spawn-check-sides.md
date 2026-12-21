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

After joining, send `Client.player.sendData('prepare')` once from a client tick handler. Wait for setup, send `jump`, then send `end` after the landing.

The test used the player name `ForgeAudit`.

`kubejs/server_scripts/spawn-check-sides.js`

The prepare message disables natural mob spawning in the test world.

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

The example reads `event.player` from the callback parameter.

## Example

```javascript
// Distinguish spawn checks from spawned entities.
let check = 0,
	joined = 0,
	soil = 0
// The first argument selects the entity type. The function handles matching events.
EntityEvents.checkSpawn('minecraft:pig', event => check++)
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:pig', event => joined++)
// Count trample events separately.
BlockEvents.farmlandTrampled(event => soil++)
function counts() {
	return [check, joined, soil].join('/')
}
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('prepare', event => {
	// Read the sender.
	const p = event.player
	// Use the current level.
	const l = p.level

	event.server.runCommandSilent('gamerule doMobSpawning false')
	// Prepare the pig.
	const pig = l.createEntity('minecraft:pig')
	// Move to the given X, Y and Z coordinates. Y sets the height.
	pig.setPosition(3.5, -59, 0.5)
	// Load spawn reasons.
	const type = Java.loadClass('net.minecraft.world.entity.MobSpawnType')
	// Access the Forge event factory.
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
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('jump', event =>
	event.server.runCommandSilent('tp ForgeAudit 0.5 -53 0.5')
)
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('end', event => {
	console.info(
		'server ' +
			counts() +
			'/' +
			// Distinguish spawn checks from spawned entities.
			event.player.level.getBlock(0, -60, 0).id
	)
})
```

## What it does

A pig passed a Forge spawn finalization check using the natural spawn type and was added to the world. `EntityEvents.checkSpawn` fired only on the server. `EntityEvents.spawned` ran once on each side. This test used an explicit spawn check.
