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

`kubejs/server_scripts/entity-script-type.js`

## Syntax

`pig.getScriptType()` reads the script environment from the entity.

## Example

```javascript
// Read an entity's script type.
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

Calling `pig.getScriptType()` on the server returned the server script type. Neither `getScriptType` nor `kjs$getScriptType` was available on the overworld level object in this test. On a server entity, `isServer()` returned true while `isClient()` and `isStartup()` returned false. The type matched itself with `test`. Its `validTypes` contained one entry. The predicate from `negate()` accepted the other two types. Combining the original with its inverse using `and` rejected the server type, while `or` accepted it. The server class filter rejected loading `dev.latvian.mods.kubejs.script.ScriptType` directly. This limits static lookups through `Java.loadClass()`. The server type returned itself from `kjs$getScriptType()`. Both the original predicate and its inverse supported `isEqual()` and `not()`. A call to `getCurrent()` without a context failed.
