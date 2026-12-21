---
title: "Create a pattern key component"
topic_id: core.startup.component-pattern-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-pattern-key.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-pattern-key.js`

## Syntax

`t.asPatternKey()`

Use a pattern key when each symbol in a recipe grid represents a value. Read the `keys` line.

## Example

```javascript
// Create a pattern key component.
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
		// Create a pattern key component.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'arrays ' +
			[
				// Create a pattern key component.
				round(a, 'oak').isJsonArray(),
				// Create a pattern key component.
				round(b, 'oak').asString,
				// Create a pattern key component.
				round(b, ['oak', 'birch']).size(),
				// Create a pattern key component.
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
	// Create a pattern key component.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Create a pattern key component.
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
	// Create a pattern key component.
	const read = renamed.read(null, source)
	// Create a pattern key component.
	const inner = map.write(null, read)
	// Create a pattern key component.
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

The symbol `D` maps to `diamond`. The pattern map reports `true` for `patternKey()` and the ordinary map reports `false`.
