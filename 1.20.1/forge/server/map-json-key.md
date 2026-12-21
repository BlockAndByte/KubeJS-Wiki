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

`kubejs/server_scripts/map-json-key.js`

## Syntax

`M.from(obj, { old: 'current' })`

The first argument is the JSON object to change. The second maps each source field to its new name. Read the `json` line.

## Example

```javascript
// Rename a JSON output key.
ServerEvents.loaded(event => {
	// Load the key mapping helpers.
	const M = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.component.SimpleMappingRecipeComponent'
	)
	// Use a mutable Java map.
	const MapType = Java.loadClass('java.util.LinkedHashMap')
	// Create the map whose first key will move.
	const src = new MapType()
	// Rename a JSON output key.
	src.put('first', 'oak')
	// Rename a JSON output key.
	src.put('second', 'birch')
	// Rename a JSON output key.
	src.put('keep', 'stone')
	// Rename a JSON output key.
	const res = M.to(src, { first: 'second', missing: 'other' })
	// Create the JSON object for the second comparison.
	const obj = JsonIO.of({ old: 2, preserve: 3 })
	// Rename a JSON output key.
	const changed = M.from(obj, { old: 'current' })
	console.info(
		'map ' +
			[
				src.containsKey('first'),
				src.get('second'),
				res.get('keep'),
				res.containsKey('other'),
				// Rename a JSON output key.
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

`SimpleMappingRecipeComponent.from(json, {old: 'current'})` moved the number from `old` to `current` on the original JSON object and preserved the other property.
