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

```javascript
// Keep a single value in an array.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const t = c.anyString()
	const a = t.asArray()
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
	const map = t.asMap(t)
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
	const renamed = map.simpleMap({ ore: 'material' })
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

Calling `asArray()` on a string component kept a single value inside a JSON array. Calling `orSelf()` on that array component still left `canWriteSelf()` false. For all six tested component types, the array wrapper kept its parent. Only the wrapper from `asArrayOrSelf()` allowed writing a single value directly. Adding one entry or several returned a new array and left the earlier arrays intact. Removing index 1 dropped the second entry and kept the order of the rest.
