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

`kubejs/startup_scripts/component-map-both.js`

## Syntax

`text.map(before, after)`

The first callback transforms the input. The second transforms the serialized output.

## Example

```javascript
// Transform both sides of a recipe component.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Use an unchanged string for comparison.
	const text = c.anyString()
	// Load the JSON value type used by the output callback.
	const Json = Java.loadClass('com.google.gson.JsonPrimitive')
	// Add a prefix before reading.
	const before = v => 'raw_' + v
	// Append a suffix to the serialized value.
	const after = json => new Json(json.asString + '_saved')
	// Apply only the input callback.
	const incoming = text.mapIn(before)
	// Apply only the output callback.
	const outgoing = text.mapOut(after)
	// Transform both sides of a recipe component.
	const both = text.map(before, after)
	function convert(component) {
		// Transform both sides of a recipe component.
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

The fourth entry on the `maps` line is `raw_diamond_saved`. The prefix was added before reading and the suffix after writing. `both.parentComponent()` returns the original string component.
