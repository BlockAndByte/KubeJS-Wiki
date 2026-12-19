---
title: "Rename a JSON output key"
topic_id: core.server.map-json-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.map-json-key.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/map-json-key.js`

```javascript
// Rename a JSON output key.
ServerEvents.loaded(event => {
	const M = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.SimpleMappingRecipeComponent'
	)
	const MapType = Java.loadClass('java.util.LinkedHashMap')
	const src = new MapType()
	// Rename a JSON output key.
	src.put('first', 'oak')
	// Rename a JSON output key.
	src.put('second', 'birch')
	// Rename a JSON output key.
	src.put('keep', 'stone')
	// Rename a JSON output key.
	const res = M.to(src, { first: 'second', missing: 'other' })
	const obj = JsonIO.of({ old: 2, preserve: 3 })
	// Rename a JSON output key.
	const changed = M.from(obj, { old: 'current' })
	console.info(
		'CORE1201 map ' +
			[
				src.containsKey('first'),
				src.get('second'),
				res.get('keep'),
				res.containsKey('other'),
				// Rename a JSON output key.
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

`SimpleMappingRecipeComponent.from(json, {old: 'current'})` moved the number from `old` to `current` on the original JSON object and preserved the other property.
