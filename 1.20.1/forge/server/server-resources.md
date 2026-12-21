---
title: "Read server reload resources"
topic_id: core.server.server-resources
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-resources.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/server-resources.js`

## Syntax

`server.getReloadableResources()` accesses reloadable resources during server load.

## Example

```javascript
// Read server reload resources.
ServerEvents.loaded(event => {
	// Get the server.
	const s = event.server
	// Select the Overworld.
	const l = s.getOverworld()
	// Prepare a pig.
	const pig = l.createEntity('minecraft:pig')
	// Get the test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Access reloadable resources.
	const resources = s.getReloadableResources()
	// Inspect pending inventory restorations.
	const restore = s.restoreInventories()
	console.info(
		'env ' +
			[
				l === s.overworld(),
				typeof l.getScriptType,
				typeof l.kjs$getScriptType,
				String(pig.getScriptType()).toLowerCase(),
				typeof pig.kjs$getScriptType
			].join('/')
	)
	console.info(
		'resources ' +
			[
				resources != null,
				restore.isEmpty(),
				p.getInventoryChangeListener() != null
			].join('/')
	)
})
```

## What it does

The object returned by `server.getReloadableResources()` was present on server load. The server's inventory restoration map was empty on the fresh test world. On the integrated server, `server.name` was a function. Read `server.getName().string` or `server.displayName.string` for the text. Both returned the same name. The level lookup returned the player’s level, and the server entity list included the player.
