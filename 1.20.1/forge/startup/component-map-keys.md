---
title: "Build a recipe component map"
topic_id: core.startup.component-map-keys
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-map-keys.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-map-keys.js`

## Syntax

`t.asMap(t)`

The string component `t` supplies both the key and value types. Read the `keys` line.

## Example

```javascript
// Build a recipe component map.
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
		// Build a recipe component map.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'arrays ' +
			[
				// Build a recipe component map.
				round(a, 'oak').isJsonArray(),
				// Build a recipe component map.
				round(b, 'oak').asString,
				// Build a recipe component map.
				round(b, ['oak', 'birch']).size(),
				// Build a recipe component map.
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
	// Build a recipe component map.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Build a recipe component map.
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
	// Build a recipe component map.
	const read = renamed.read(null, source)
	// Build a recipe component map.
	const inner = map.write(null, read)
	// Build a recipe component map.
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

The map retained `ore` as `diamond` and `rod` as `stick`. Its `patternKey()` flag was false.
