---
title: "Read an entity's script type"
topic_id: core.server.entity-script-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-script-type.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/entity-script-type.js`

```javascript
// Read an entity's script type.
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

Calling `pig.getScriptType()` on the server returned the server script type. Neither `getScriptType` nor `kjs$getScriptType` was available on the overworld level object in this test.
