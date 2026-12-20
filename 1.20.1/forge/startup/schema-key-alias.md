---
title: "Give a recipe key other names"
topic_id: core.startup.schema-key-alias
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-key-alias.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-key-alias.js`

```javascript
// Give a recipe key other names.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const a = c
		.anyString()
		.key('name')
		['alt(java.lang.String)']('title')
		// Give a recipe key other names.
		.alt('label', 'caption')
		.preferred('text')
	const b = c
		.anyString()
		.key('group')
		.optional('tools')
		.exclude()
		.noBuilders()
		.alwaysWrite()
		.allowEmpty()
	const d = c.anyString().key('desc').defaultOptional()
	const n = event.namespace('audit')
	// Give a recipe key other names.
	n.registerBasic('entry', a, b, d)
	const s = n.get('entry').schema
	console.info(
		'CORE1201 names ' +
			[
				a.names.size(),
				a.names.contains('text'),
				a.name,
				a.names.contains('caption')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 options ' +
			[
				a.includeInAutoConstructors(),
				b.includeInAutoConstructors(),
				d.includeInAutoConstructors(),
				s.minRequiredArguments(),
				Object.keys(s.constructors()).length
			].join('/') +
			' END'
	)
})
```

## What it does

Use `key['alt(java.lang.String)']('title')` for one alias or `key.alt('label', 'caption')` for two. The primary name remained name. Calling `preferred('text')` also added text to the accepted names. A directly constructed recipe key retained its component and name. It had the same hash code as a key created with the same name through the component.

## Issues

Rhino could not choose between the single-string and variable-argument overloads of `key.alt('title')`.
