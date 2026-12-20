---
title: "Transform a component after writing"
topic_id: core.startup.component-map-out
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-map-out.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-map-out.js`

```javascript
// Transform a component after writing.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const text = c.anyString()
	const Json = Java.loadClass('com.google.gson.JsonPrimitive')
	const before = v => 'raw_' + v
	const after = json => new Json(json.asString + '_saved')
	const incoming = text.mapIn(before)
	const outgoing = text.mapOut(after)
	// Transform a component after writing.
	const both = text.map(before, after)
	function convert(component) {
		// Transform a component after writing.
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

The `mapOut()` callback received a Gson element. Returning a new JsonPrimitive containing the original string plus `_saved` produced diamond_saved.
