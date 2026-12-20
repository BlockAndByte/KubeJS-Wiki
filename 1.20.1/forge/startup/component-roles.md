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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/component-roles.js`

```javascript
// Identify a recipe component role.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const text = c.anyString()
	const Json = Java.loadClass('com.google.gson.JsonPrimitive')
	const before = v => 'raw_' + v
	const after = json => new Json(json.asString + '_saved')
	const incoming = text.mapIn(before)
	const outgoing = text.mapOut(after)
	// Identify a recipe component role.
	const both = text.map(before, after)
	function convert(component) {
		// Identify a recipe component role.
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

Call `role()` on a component in the schema registry. The input item passed `isInput()`, the output item passed `isOutput()`, and the string component passed `isOther()` but failed `isOutput()`. The string, array, pair, choice, mapped string and custom object had no ingredient or result role. Each reported `role().isOther()`.
