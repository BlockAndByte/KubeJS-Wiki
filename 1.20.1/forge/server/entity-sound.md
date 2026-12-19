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

The server listens for `signal`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/entity-sound.js`

```javascript
// Pass the event filter and callback.
ForgeEvents.onEvent('net.minecraftforge.event.PlayLevelSoundEvent$AtPosition', event => {
	if (
		!event.level.isClientSide() &&
		String(event.sound.value().location) === 'minecraft:block.anvil.land'
	) {
		console.info(
			'CORE1201 audio ' +
				[Number(event.newVolume), Number(event.newPitch)].join('/') +
				' END'
		)
	}
})
```

`kubejs/server_scripts/entity-sound.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('signal', event => {
	const p = event.player

	const pig = p.level.createEntity('minecraft:pig')
	// Pass the x, y and z coordinates.
	pig.setPosition(p.x, p.y, p.z)
	pig.playSound('minecraft:block.anvil.land')
	// Play a sound at an entity.
	pig.playSound('minecraft:block.anvil.land', 0.5, 1.5)
})
```

## What it does

The Forge sound event reported volume 1 and pitch 1 for `pig.playSound('minecraft:block.anvil.land')`. Calling `pig.playSound('minecraft:block.anvil.land', 0.5, 1.5)` set the volume to 0.5 and pitch to 1.5. The test measured the event while muted.
