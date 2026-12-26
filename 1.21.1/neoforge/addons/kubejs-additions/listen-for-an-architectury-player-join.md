---
title: "Listen for an Architectury player join"
topic_id: addon.kubejs-additions.listen-for-an-architectury-player-join
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-additions.listen-for-an-architectury-player-join.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-additions_listen-for-an-architectury-player-join.js`. Restart Minecraft.

## Syntax

`register(name, class, field)` assigns an ID to the event field. `handleStartup(name, callback)` listens for that ID in startup scripts.

## Example

```javascript
// Expose Architectury’s player join event under a short name.
ArchEvents.registry(event => {
	// Load the class that declares the player event.
	const PlayerEvent = Java.loadClass('dev.architectury.event.events.common.PlayerEvent')
	// Supply the listener ID, event class and static field name.
	global.joinName = event.register('field_join', PlayerEvent, 'PLAYER_JOIN')
})

// Log which callback ran when a player joined.
ArchEvents.handleStartup('field_join', event => {
	console.info('Player callback: ' + event.methodName)
})
```

## What it does

The join callback reported `join` with one player argument and a void return type. The world was loaded with a single player.
