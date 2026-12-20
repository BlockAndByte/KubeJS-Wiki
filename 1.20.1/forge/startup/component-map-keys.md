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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-map-keys.js`

```javascript
// Build a recipe component map.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const t = c.anyString()
	const a = t.asArray()
	const b = t.asArrayOrSelf()
	function round(comp, value) {
		// Build a recipe component map.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'CORE1201 arrays ' +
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
			].join('/') +
			' END'
	)
	const map = t.asMap(t)
	const pattern = t.asPatternKey()
	// Build a recipe component map.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Build a recipe component map.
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
	// Build a recipe component map.
	const read = renamed.read(null, source)
	// Build a recipe component map.
	const inner = map.write(null, read)
	// Build a recipe component map.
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

For a string component named text, `text.asMap(text)` kept the ore and rod keys with their diamond and stick values. Its `patternKey()` flag was false. The simple mapping component returned `simple_mapping` as its type.
