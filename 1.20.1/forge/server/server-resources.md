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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/server-resources.js`

```javascript
// Read server reload resources.
ServerEvents.loaded(event => {
	const s = event.server
	const l = s.getOverworld()
	const pig = l.createEntity('minecraft:pig')
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	const resources = s.getReloadableResources()
	const restore = s.restoreInventories()
	console.info(
		'CORE1201 env ' +
			[
				l === s.overworld(),
				typeof l.getScriptType,
				typeof l.kjs$getScriptType,
				String(pig.getScriptType()).toLowerCase(),
				typeof pig.kjs$getScriptType
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 resources ' +
			[
				resources != null,
				restore.isEmpty(),
				p.getInventoryChangeListener() != null
			].join('/') +
			' END'
	)
})
```

## What it does

The object returned by `server.getReloadableResources()` was present on server load. The server's inventory restoration map was empty on the fresh test world. On the integrated server, `server.name` was a function. Read `server.getName().string` or `server.displayName.string` for the text. Both returned the same name. The level lookup returned the player’s level, and the server entity list included the player.
