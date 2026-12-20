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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-pattern-key.js`

```javascript
// Create a pattern key component.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const t = c.anyString()
	const a = t.asArray()
	const b = t.asArrayOrSelf()
	function round(comp, value) {
		// Create a pattern key component.
		return comp.write(null, comp.read(null, value))
	}
	console.info(
		'CORE1201 arrays ' +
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
			].join('/') +
			' END'
	)
	const map = t.asMap(t)
	const pattern = t.asPatternKey()
	// Create a pattern key component.
	const obj = round(map, { ore: 'diamond', rod: 'stick' })
	// Create a pattern key component.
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
	// Create a pattern key component.
	const read = renamed.read(null, source)
	// Create a pattern key component.
	const inner = map.write(null, read)
	// Create a pattern key component.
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

`text.asPatternKey()` kept D mapped to diamond and set `patternKey()` to true. For each tested component, `asPatternKey()` set the pattern flag. A map keyed by the string component left it unset.
