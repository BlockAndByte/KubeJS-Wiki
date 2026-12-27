---
title: "Identify a respawn after death"
topic_id: addon.kubejs-additions.identify-a-respawn-after-death
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-additions.identify-a-respawn-after-death.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-additions_identify-a-respawn-after-death.js`. Restart Minecraft.

## Syntax

`event.causedByDeath()`

`causedByDeath()` identifies a death. The clone event gives access to `oldPlayer` and `newPlayer` before the respawn event.

## Example

```javascript
// Compare the original player and the replacement after a death.
CommonAddedEvents.playerClone(event => {
	// Compare the flags with the subsequent respawn.
	const flags = [event.causedByDeath(), event.causedByPortal(), event.leavingEnd(), event.returningFromEnd()]
	if (event.player == event.entity && event.server && event.registries && event.level) {
		console.info('Clone flags: ' + flags.join('/'))
		console.info('Same UUID: ' + event.oldPlayer.uuid.equals(event.newPlayer.uuid))
	}
})

// Confirm that the replacement player has respawned.
CommonAddedEvents.playerRespawn(event => {
	if (event.causedByPortal() || event.leavingEnd() || event.returningFromEnd()) return
	if (event.player == event.entity && event.server && event.registries && event.level) {
		console.info('Respawned after death: ' + event.causedByDeath())
	}
})
```

## What it does

The player UUID stayed the same.

## Issues

> After either a lethal fall or a kill command, the clone event reported death as false and all three portal flags as true. The respawn event correctly reported death. Use the respawn event to distinguish a death in this case.
