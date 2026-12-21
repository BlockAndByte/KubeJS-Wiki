---
title: "Rename a recipe field on read and write"
topic_id: core.startup.component-simple-map
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-simple-map.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-simple-map.js`

## Syntax

`map.simpleMap({ ore: 'material' })`

The object maps the external field name to the internal key. Read the `rename` line.

## Example

```javascript
// Rename a recipe field on read and write.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Use strings as the example values.
	const t = c.anyString()
	// Keep even one value inside an array.
	const a = t.asArray()
	// Allow one value to be written without brackets.
	const b = t.asArrayOrSelf()
	function round(comp, value) {
		// Rename a recipe field on read and write.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'arrays ' +
			[
				// Rename a recipe field on read and write.
				round(a, 'oak').isJsonArray(),
				// Rename a recipe field on read and write.
				round(b, 'oak').asString,
				// Rename a recipe field on read and write.
				round(b, ['oak', 'birch']).size(),
				// Rename a recipe field on read and write.
				round(b, []).size(),
				a.newArray(3).length,
				a.newArray(0).length,
				a.orSelf().canWriteSelf()
			].join('/')
	)
	// Build a map with string keys and values.
	const map = t.asMap(t)
	// Create a map for pattern symbols.
	const pattern = t.asPatternKey()
	// Rename a recipe field on read and write.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Rename a recipe field on read and write.
	const keys = round(pattern, { D: 'diamond', S: 'stick' })
	console.info(
		'keys ' +
			[
				obj.get('ore').asString,
				obj.get('rod').asString,
				keys.get('D').asString,
				pattern.patternKey(),
				map.patternKey()
			].join('/')
	)
	// Read ore as material and restore the original name on write.
	const renamed = map.simpleMap({ ore: 'material' })
	// Parse a Gson object with one mapped key and one extra key.
	const source = Java.loadClass('com.google.gson.JsonParser').parseString(
		'{"ore":"diamond","extra":"stick"}'
	)
	// Rename a recipe field on read and write.
	const read = renamed.read(null, source)
	// Rename a recipe field on read and write.
	const inner = map.write(null, read)
	// Rename a recipe field on read and write.
	const output = renamed.write(null, read)
	console.info(
		'rename ' +
			[
				inner.has('material'),
				inner.has('ore'),
				output.get('ore').asString,
				output.get('extra').asString,
				output.has('material')
			].join('/')
	)
})
```

## What it does

On a string map component, `simpleMap({ore: 'material'})` read the ore field as material and wrote it back as ore. An extra field survived the round trip. The simple map wrapper retained a reference to its parent in all six tested forms.

## Issues

> Passing a plain JavaScript object into this read caused an UnsupportedOperationException in Rhino. Passing a Gson object from `JsonParser.parseString()` worked.
