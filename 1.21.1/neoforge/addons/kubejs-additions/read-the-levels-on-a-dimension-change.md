---
title: "Read the levels on a dimension change"
topic_id: addon.kubejs-additions.read-the-levels-on-a-dimension-change
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-additions.read-the-levels-on-a-dimension-change.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-additions_read-the-levels-on-a-dimension-change.js`. Restart Minecraft.

## Syntax

`oldLevel` and `newLevel` provide the level objects. `oldWorldKey` and `newWorldKey` provide their registry keys.

## Example

```javascript
// Compare the dimension keys with the actual levels on each trip.
CommonAddedEvents.playerChangeDimension(event => {
	// Check the previous level against its registry key.
	const origin = String(event.oldLevel.dimension) == String(event.oldWorldKey.location())
	// Check the destination level against its registry key.
	const target = String(event.newLevel.dimension) == String(event.newWorldKey.location())
	// Confirm that this player is the travelling entity.
	const player = event.entity == event.player
	// Check the current level and the server registry access.
	const current = event.level == event.newLevel && event.registries == event.server.registryAccess()
	console.info('Arrival in ' + event.newWorldKey.location() + ' confirmed: ' + (origin && target && player && current))
})
```

## What it does

Both level keys matched on a round trip between the overworld and the Nether. The current level was the destination and the event entity was the travelling player.
