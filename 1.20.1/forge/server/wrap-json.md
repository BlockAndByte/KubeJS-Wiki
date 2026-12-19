---
title: "Choose a JSON conversion mode"
topic_id: core.server.wrap-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.wrap-json.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/wrap-json.js`

```javascript
// Choose a JSON conversion mode.
ServerEvents.loaded(event => {
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const T = Java.loadClass('dev.latvian.mods.kubejs.util.JSObjectType')
	const a = JsonIO.parseRaw('[1,2]')
	const b = JsonIO.parseRaw('{"wood":"oak"}')
	const types = [T.ANY, T.MAP, T.LIST]
	console.info(
		'CORE1201 gates ' +
			types
				.map(t =>
					[
						t.checkList(),
						t.checkMap(),
						// Choose a JSON conversion mode.
						U.wrap(a, t) != null,
						// Choose a JSON conversion mode.
						U.wrap(b, t) != null
					].join('/')
				)
				.join(',') +
			' END'
	)
	console.info(
		'CORE1201 data ' +
			[
				// Choose a JSON conversion mode.
				U.wrap(a, T.LIST).size(),
				// Choose a JSON conversion mode.
				U.wrap(b, T.MAP).get('wood').asString,
				// Choose a JSON conversion mode.
				U.wrap(Utils.id('minecraft:oak_log'), T.ANY),
				// Choose a JSON conversion mode.
				U.wrap(JsonIO.parseRaw('null'), T.ANY) == null
			].join('/') +
			' END'
	)
	const item = Item.of('minecraft:stick').getClass()
	console.info(
		'CORE1201 type ' +
			[U.getRawType(item) === item, U.toMappedTypeString(item)].join('/') +
			' END'
	)
})
```

## What it does

The Java helper UtilsJS.wrap accepted a JSON array with JSObjectType.LIST and a JSON object with JSObjectType.MAP. The opposite combinations returned null. ANY accepted both shapes, converted an oak log ID to its namespaced string and returned null for JSON null.
