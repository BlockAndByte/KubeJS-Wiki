---
title: "Write a single value without brackets"
topic_id: core.startup.component-scalar
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-scalar.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-scalar.js`

## Syntax

`t.asArrayOrSelf()`

Read the second, third and fourth values on the `arrays` line. They describe the single string, the two-element array and the empty array.

## Example

```javascript
// Write a single value without brackets.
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
		// Write a single value without brackets.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'arrays ' +
			[
				// Write a single value without brackets.
				round(a, 'oak').isJsonArray(),
				// Write a single value without brackets.
				round(b, 'oak').asString,
				// Write a single value without brackets.
				round(b, ['oak', 'birch']).size(),
				// Write a single value without brackets.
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
	// Write a single value without brackets.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Write a single value without brackets.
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
	// Write a single value without brackets.
	const read = renamed.read(null, source)
	// Write a single value without brackets.
	const inner = map.write(null, read)
	// Write a single value without brackets.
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

A single `oak` value was written directly as a string. Two values stayed in an array and an empty array stayed empty. Calling `orSelf()` on an existing array kept the original array behavior.
