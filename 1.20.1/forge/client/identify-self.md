---
title: "Identify the local player"
topic_id: core.client.identify-self
kind: guide
folders:
  - startup_scripts
  - client_scripts
examples:
  - core.client.identify-self.example1
  - core.client.identify-self.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/identify-self.js`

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

`kubejs/client_scripts/identify-self.js`

```javascript
// Identify the local player.
let ticks = 0
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) Client.player.sendData('signal')
	if (ticks === 50) {
		console.info(
			'CORE1201 local ' +
				[
					Client.player.isSelf(),
					Client.player.isMiningBlock(),
					Client.isKeyDown(290),
					Client.isShiftDown(),
					Client.isCtrlDown(),
					Client.isAltDown()
				].join('/') +
				' END'
		)
	}
})
```

## What it does

The expression `Client.player.isSelf()` returned true for the connected local player.
