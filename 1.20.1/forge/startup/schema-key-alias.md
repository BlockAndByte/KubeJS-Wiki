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

`kubejs/startup_scripts/schema-key-alias.js`

## Syntax

`key['alt(java.lang.String)']('title')`

The explicit overload adds one alias. For two aliases, pass the names separately to `alt`. Read the `names` line.

## Example

```javascript
// Give a recipe key other names.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Assign alternative names to the required name key.
	const a = c
		.anyString()
		.key('name')
		['alt(java.lang.String)']('title')
		// Give a recipe key other names.
		.alt('label', 'caption')
		.preferred('text')
	// Exclude the optional group from automatic constructors.
	const b = c
		.anyString()
		.key('group')
		.optional('tools')
		.exclude()
		.noBuilders()
		.alwaysWrite()
		.allowEmpty()
	// Keep the description optional with its default settings.
	const d = c.anyString().key('desc').defaultOptional()
	// Select the audit namespace.
	const n = event.namespace('audit')
	// Give a recipe key other names.
	n.registerBasic('entry', a, b, d)
	// Inspect the registered entry schema.
	const s = n.get('entry').schema
	console.info(
		'names ' +
			[
				a.names.size(),
				a.names.contains('text'),
				a.name,
				a.names.contains('caption')
			].join('/')
	)
	console.info(
		'options ' +
			[
				a.includeInAutoConstructors(),
				b.includeInAutoConstructors(),
				d.includeInAutoConstructors(),
				s.minRequiredArguments(),
				Object.keys(s.constructors()).length
			].join('/')
	)
})
```

## What it does

The primary name stayed `name`. The aliases include `title`, `label` and `caption`. Calling `preferred('text')` also added `text` to the accepted names.

## Issues

> Rhino could not choose between the single-string and variable-argument overloads of `key.alt('title')`.
