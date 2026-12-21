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

`kubejs/server_scripts/wrap-json.js`

## Syntax

`UtilsJS.wrap(value, mode)`

Choose `LIST` for an array, `MAP` for an object or `ANY` to allow either shape.

## Example

```javascript
// Choose a JSON conversion mode.
ServerEvents.loaded(event => {
	// Load the Java conversion helper.
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Access the conversion modes.
	const T = Java.loadClass('dev.latvian.mods.kubejs.util.JSObjectType')
	// Parse a two-element array.
	const a = JsonIO.parseRaw('[1,2]')
	// Parse an object containing the wood type.
	const b = JsonIO.parseRaw('{"wood":"oak"}')
	// Compare unrestricted, map and list modes.
	const types = [T.ANY, T.MAP, T.LIST]
	console.info(
		'gates ' +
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
				.join(',')
	)
	console.info(
		'data ' +
			[
				// Choose a JSON conversion mode.
				U.wrap(a, T.LIST).size(),
				// Choose a JSON conversion mode.
				U.wrap(b, T.MAP).get('wood').asString,
				// Choose a JSON conversion mode.
				U.wrap(Utils.id('minecraft:oak_log'), T.ANY),
				// Choose a JSON conversion mode.
				U.wrap(JsonIO.parseRaw('null'), T.ANY) == null
			].join('/')
	)
	// Inspect the Java class of the stick stack.
	const item = Item.of('minecraft:stick').getClass()
	console.info(
		'type ' +
			[U.getRawType(item) === item, U.toMappedTypeString(item)].join('/')
	)
})
```

## What it does

The Java helper UtilsJS.wrap accepted a JSON array with JSObjectType.LIST and a JSON object with JSObjectType.MAP. The opposite combinations returned null. ANY accepted both shapes, converted an oak log ID to its namespaced string and returned null for JSON null.
