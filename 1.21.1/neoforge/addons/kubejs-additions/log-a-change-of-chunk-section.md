---
title: "Log a change of chunk section"
topic_id: addon.kubejs-additions.log-a-change-of-chunk-section
kind: guide
addon_id: kubejs-additions
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-additions.log-a-change-of-chunk-section.example1
---

Requires [KubeJS Additions kubejsadditions-neoforge-6.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-additions_log-a-change-of-chunk-section.js`. Restart Minecraft.

## Syntax

`prevX`, `prevY` and `prevZ` describe the previous section. `chunkX`, `chunkY` and `chunkZ` describe the new one.

## Example

```javascript
// Log a player's move between chunk sections.
CommonAddedEvents.entityEnterChunk(event => {
	if (!event.entity.isPlayer() || event.player != event.entity) return
	if (event.level != event.player.level || !event.server || !event.registries) return
	// Collect the previous section coordinates.
	const previous = [event.prevX, event.prevY, event.prevZ]
	// Collect the new section coordinates.
	const current = [event.chunkX, event.chunkY, event.chunkZ]
	console.info('Section: ' + previous.join('/') + ' to ' + current.join('/'))
})
```

## What it does

Moving from block coordinates 5, 80, 5 to 21, 96, 37 changed the section from 0/5/0 to 1/6/2.
