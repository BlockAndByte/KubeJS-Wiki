---
title: "Offset an ender pearl destination"
topic_id: addon.morejs.offset-an-ender-pearl-destination
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.offset-an-ender-pearl-destination.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_offset-an-ender-pearl-destination.js`. Restart Minecraft.

## Syntax

`x`, `y` and `z` give the target coordinates. Check `type` before changing them.

## Example

```javascript
// Adjust the destination of an ender pearl.
MoreJS.teleport(event => {
	if (String(event.type).toLowerCase() != 'ender_pearl') return
	// Check the player and the destination level.
	const player = event.player
	if (!player || player != event.entity || event.level != player.level) return
	if (!event.registries || !event.server) return
	// Read the destination before applying an offset.
	const target = [event.x, event.y, event.z]
	event.x = target[0] + 1
	event.y = target[1] + 1
	event.z = target[2] + 2
	console.info('Offset pearl target')
})
```

## What it does

A pearl above X 5.5 and Z 5.5 moved its owner to X 6.5 and Z 7.5. The player landed on the test platform. An ordinary teleport command did not trigger this hook. Use safe landing positions.
