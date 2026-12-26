---
title: "Inspect the animal in a taming event"
topic_id: addon.kubejs-additions.inspect-the-animal-in-a-taming-event
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-additions.inspect-the-animal-in-a-taming-event.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-additions_inspect-the-animal-in-a-taming-event.js`. Restart Minecraft.

## Syntax

`EntityTameEventJS.of(animal, player)` creates an event object. `animal` and `player` identify the two participants.

## Example

```javascript
// Inspect a taming event object without taming an animal.
PlayerEvents.loggedIn(event => {
	// Create a wolf in memory without spawning it.
	const wolf = event.level.createEntity('minecraft:wolf')
	// Load the taming event class.
	const Tame = Java.loadClass('pie.ilikepiefoo.events.EntityTameEventJS')
	// Supply the animal and the player for this example.
	const sample = Tame.of(wolf, event.player)
	console.info('Animal: ' + sample.animal.type)
})
```

## What it does

The sample reported a wolf. Constructing this object does not spawn or tame the wolf.
