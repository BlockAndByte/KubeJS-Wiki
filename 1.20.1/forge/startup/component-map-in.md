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

## Syntax

`text.mapIn(before)`

The function receives a value before the component reads it. Compare the first two entries on the `maps` line.

## Example

```javascript
// Transform a component before reading.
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
