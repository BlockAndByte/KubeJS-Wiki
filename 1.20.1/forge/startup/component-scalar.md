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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-scalar.js`

```javascript
// Write a single value without brackets.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const t = c.anyString()
	const a = t.asArray()
	const b = t.asArrayOrSelf()
	function round(comp, value) {
		// Write a single value without brackets.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'CORE1201 arrays ' +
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
			].join('/') +
			' END'
	)
	const map = t.asMap(t)
	const pattern = t.asPatternKey()
	// Write a single value without brackets.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Write a single value without brackets.
	const keys = round(pattern, { D: 'diamond', S: 'stick' })
	console.info(
		'CORE1201 keys ' +
			[
				obj.get('ore').asString,
				obj.get('rod').asString,
				keys.get('D').asString,
				pattern.patternKey(),
				map.patternKey()
			].join('/') +
			' END'
	)
	const renamed = map.simpleMap({ ore: 'material' })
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
		'CORE1201 rename ' +
			[
				inner.has('material'),
				inner.has('ore'),
				output.get('ore').asString,
				output.get('extra').asString,
				output.has('material')
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `asArrayOrSelf()` on a string component wrote a single oak value as a string. Two values stayed in an array, and an empty array stayed empty. The ArrayRecipeComponent constructor accepted a string component, a true flag allowing scalar output, the array class and an empty array. A one-element array containing oak then wrote as the string oak. Calling `orSelf()` on an existing array returned the same object. It still wrote one value as an array. To write a single string directly, call `asArrayOrSelf()` on the string component instead.
