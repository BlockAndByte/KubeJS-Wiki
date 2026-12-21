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

`kubejs/startup_scripts/identify-self.js`

This shared example includes a separate startup sound listener. The client sends `signal` before the keyboard check. It requires a loaded player.

## Syntax

`Client.player.isSelf()`

Read the first value in `local` to check the local player.

## Examples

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

`kubejs/client_scripts/identify-self.js`

```javascript
// Identify the local player.
let ticks = 0
// Send a packet on tick 30 and read the local player on tick 50.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 30) Client.player.sendData('signal')
	if (ticks === 50) {
		console.info(
			'local ' +
				[
					Client.player.isSelf(),
					Client.player.isMiningBlock(),
					Client.isKeyDown(290),
					Client.isShiftDown(),
					Client.isCtrlDown(),
					Client.isAltDown()
				].join('/')
		)
	}
})
```

## What it does

The expression `Client.player.isSelf()` returned true for the connected local player.
