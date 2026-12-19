---
title: "Transform both sides of a recipe component"
topic_id: core.startup.component-map-both
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-map-both.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-map-both.js`

```javascript
// Transform both sides of a recipe component.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const text = c.anyString()
	const Json = Java.loadClass('com.google.gson.JsonPrimitive')
	const before = v => 'raw_' + v
	const after = json => new Json(json.asString + '_saved')
	const incoming = text.mapIn(before)
	const outgoing = text.mapOut(after)
	// Transform both sides of a recipe component.
	const both = text.map(before, after)
	function convert(component) {
		// Transform both sides of a recipe component.
		return component.write(null, component.read(null, 'diamond')).asString
	}
	console.info(
		'CORE1201 maps ' +
			[
				convert(text),
				convert(incoming),
				convert(outgoing),
				convert(both),
				both.parentComponent() === text
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 roles ' +
			[
				c.inputItem().role().isInput(),
				c.outputItem().role().isOutput(),
				text.role().isOther(),
				text.role().isOutput()
			].join('/') +
			' END'
	)
})
```

## What it does

`text.map(before, after)` applied the first callback before reading and the second after writing. The combined result was raw_diamond_saved. Calling `parentComponent()` returned the original string component.
