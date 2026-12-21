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

`kubejs/server_scripts/map-recipe-key.js`

## Syntax

`M.to(src, { first: 'second', missing: 'other' })`

Pass a mutable Java map followed by a mapping from old keys to new keys. Read the `map` line.

## Example

```javascript
// Rename a recipe component key.
ServerEvents.loaded(event => {
	// Load the key mapping helpers.
	const M = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.SimpleMappingRecipeComponent'
	)
	// Use a mutable Java map.
	const MapType = Java.loadClass('java.util.LinkedHashMap')
	// Create the map whose first key will move.
	const src = new MapType()
	// Rename a recipe component key.
	src.put('first', 'oak')
	// Rename a recipe component key.
	src.put('second', 'birch')
	// Rename a recipe component key.
	src.put('keep', 'stone')
	// Rename a recipe component key.
	const res = M.to(src, { first: 'second', missing: 'other' })
	// Create the JSON object for the second comparison.
	const obj = JsonIO.of({ old: 2, preserve: 3 })
	// Rename a recipe component key.
	const changed = M.from(obj, { old: 'current' })
	console.info(
		'map ' +
			[
				src.containsKey('first'),
				src.get('second'),
				res.get('keep'),
				res.containsKey('other'),
				// Rename a recipe component key.
				M.to('word', { a: 'b' })
			].join('/')
	)
	console.info(
		'json ' +
			[obj.has('old'), obj.get('current').asInt, changed.get('preserve').asInt].join(
				'/'
			)
	)
})
```

## What it does

The value `oak` moved from `first` to `second`, overwriting `birch`. The missing source key created no `other` entry. Use a copy if you need to preserve the original map.

## Issues

> Passing a plain JavaScript object as the input to this read operation raised `UnsupportedOperationException`. Supply a mutable Java map for the input. The mapping rules themselves can use a JavaScript object.
