---
title: "Play a sound at an entity"
topic_id: core.server.entity-sound
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.entity-sound.example1
  - core.server.entity-sound.example2
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Save the following files before starting Minecraft. Restart after changing startup scripts.

After joining, send `Client.player.sendData('signal')` once from a client tick handler.

## Syntax

`pig.playSound(sound, volume, pitch)`

Pass the sound ID alone for the defaults or supply volume and pitch. The server listens for the `signal` client packet.

## Examples

`kubejs/startup_scripts/entity-sound.js`

```javascript
// The first argument selects the Forge event class. The function handles matching events.
ForgeEvents.onEvent('net.minecraftforge.event.PlayLevelSoundEvent$AtPosition', event => {
	if (
		!event.level.isClientSide() &&
		String(event.sound.value().location) === 'minecraft:block.anvil.land'
	) {
		console.info(
			'audio ' +
				[Number(event.newVolume), Number(event.newPitch)].join('/')
		)
	}
})
```

`kubejs/server_scripts/entity-sound.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('signal', event => {
	// Identify the packet sender.
	const p = event.player

	// Create a pig as the sound source.
	const pig = p.level.createEntity('minecraft:pig')
	// Move to the given X, Y and Z coordinates. Y sets the height.
	pig.setPosition(p.x, p.y, p.z)
	pig.playSound('minecraft:block.anvil.land')
	// Play a sound at an entity.
	pig.playSound('minecraft:block.anvil.land', 0.5, 1.5)
})
```

## What it does

The Forge sound event reported volume 1 and pitch 1 for `pig.playSound('minecraft:block.anvil.land')`. Calling `pig.playSound('minecraft:block.anvil.land', 0.5, 1.5)` set the volume to 0.5 and pitch to 1.5. The test measured the event while muted. The item and the item frame both emitted a Forge sound event with volume and pitch 1 by default. Supplying the volume and pitch explicitly changed those event values. Calling `playSound` on a list containing a cow and a player produced one event for each member. A call on the player alone produced a single event. Explicit volume and pitch applied to every member. On the local player, both forms reached Forge’s client `PlaySoundEvent`. This confirmed submission for playback. The test did not measure audible volume or pitch.
