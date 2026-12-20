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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-simple-map.js`

```javascript
// Rename a recipe field on read and write.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const t = c.anyString()
	const a = t.asArray()
	const b = t.asArrayOrSelf()
	function round(comp, value) {
		// Rename a recipe field on read and write.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'CORE1201 arrays ' +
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
			].join('/') +
			' END'
	)
	const map = t.asMap(t)
	const pattern = t.asPatternKey()
	// Rename a recipe field on read and write.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Rename a recipe field on read and write.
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
	// Rename a recipe field on read and write.
	const read = renamed.read(null, source)
	// Rename a recipe field on read and write.
	const inner = map.write(null, read)
	// Rename a recipe field on read and write.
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

On a string map component, `simpleMap({ore: 'material'})` read the ore field as material and wrote it back as ore. An extra field survived the round trip. The simple map wrapper retained a reference to its parent in all six tested forms.

## Issues

Passing a plain JavaScript object into this read caused an UnsupportedOperationException in Rhino. Passing a Gson object from `JsonParser.parseString()` worked.
