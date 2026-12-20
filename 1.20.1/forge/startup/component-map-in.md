---
title: "Transform a component before reading"
topic_id: core.startup.component-map-in
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-map-in.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-map-in.js`

```javascript
// Transform a component before reading.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const text = c.anyString()
	const Json = Java.loadClass('com.google.gson.JsonPrimitive')
	const before = v => 'raw_' + v
	const after = json => new Json(json.asString + '_saved')
	const incoming = text.mapIn(before)
	const outgoing = text.mapOut(after)
	// Transform a component before reading.
	const both = text.map(before, after)
	function convert(component) {
		// Transform a component before reading.
		return component.write(null, component.read(null, 'diamond')).asString
	}
	console.info(
		'maps ' +
			[
				convert(text),
				convert(incoming),
				convert(outgoing),
				convert(both),
				both.parentComponent() === text
			].join('/')
	)
	console.info(
		'roles ' +
			[
				c.inputItem().role().isInput(),
				c.outputItem().role().isOutput(),
				text.role().isOther(),
				text.role().isOutput()
			].join('/')
	)
})
```

## What it does

On a string component, `mapIn(v => 'raw_' + v)` changed diamond to raw_diamond before reading. The unmodified component still returned diamond.
