---
title: "Rename a recipe component key"
topic_id: core.server.map-recipe-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.map-recipe-key.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/map-recipe-key.js`

```javascript
// Rename a recipe component key.
ServerEvents.loaded(event => {
	const M = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.SimpleMappingRecipeComponent'
	)
	const MapType = Java.loadClass('java.util.LinkedHashMap')
	const src = new MapType()
	// Rename a recipe component key.
	src.put('first', 'oak')
	// Rename a recipe component key.
	src.put('second', 'birch')
	// Rename a recipe component key.
	src.put('keep', 'stone')
	// Rename a recipe component key.
	const res = M.to(src, { first: 'second', missing: 'other' })
	const obj = JsonIO.of({ old: 2, preserve: 3 })
	// Rename a recipe component key.
	const changed = M.from(obj, { old: 'current' })
	console.info(
		'CORE1201 map ' +
			[
				src.containsKey('first'),
				src.get('second'),
				res.get('keep'),
				res.containsKey('other'),
				// Rename a recipe component key.
				M.to('word', { a: 'b' })
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 json ' +
			[obj.has('old'), obj.get('current').asInt, changed.get('preserve').asInt].join(
				'/'
			) +
			' END'
	)
})
```

## What it does

`SimpleMappingRecipeComponent.to(source, {first: 'second'})` moved the value to `second` in the original Java map, overwriting the previous value. A missing source key created nothing. Use a copy if you need the original keys. Reading a mutable LinkedHashMap through a SimpleMappingRecipeComponent changed the key metal to name in the supplied map. Writing the component restored metal in the JSON output.

## Issues

Passing a plain JavaScript object as the input to this read operation raised `UnsupportedOperationException`. Supply a mutable Java map for the input. The mapping rules themselves can use a JavaScript object.
