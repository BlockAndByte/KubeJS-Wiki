---
title: "Keep a single value in an array"
topic_id: core.startup.component-array
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-array.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-array.js`

## Syntax

`t.asArray()`

Use the first value in the `arrays` log line to see whether one string stays in an array.

## Example

```javascript
// Keep a single value in an array.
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
		// Keep a single value in an array.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'arrays ' +
			[
				// Keep a single value in an array.
				round(a, 'oak').isJsonArray(),
				// Keep a single value in an array.
				round(b, 'oak').asString,
				// Keep a single value in an array.
				round(b, ['oak', 'birch']).size(),
				// Keep a single value in an array.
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
	// Keep a single value in an array.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Keep a single value in an array.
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
	// Keep a single value in an array.
	const read = renamed.read(null, source)
	// Keep a single value in an array.
	const inner = map.write(null, read)
	// Keep a single value in an array.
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

Writing `oak` through `a` keeps the brackets. Calling `a.orSelf()` on the existing array did not enable single-value output. For that behavior, start with [asArrayOrSelf](component-scalar.md).
