---
title: "Identify a recipe component role"
topic_id: core.startup.component-roles
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-roles.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-roles.js`

## Syntax

`component.role()`

Look at the `roles` line. It checks input, output and other roles in that order.

## Example

```javascript
// Identify a recipe component role.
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
	// Identify a recipe component role.
	const both = text.map(before, after)
	function convert(component) {
		// Identify a recipe component role.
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

Call `role()` on a component in the schema registry. The input item passed `isInput()`, the output item passed `isOutput()`, and the string component passed `isOther()` but failed `isOutput()`. The string, array, pair, choice, mapped string and custom object had no ingredient or result role. Each reported `role().isOther()`.
