---
title: "Exclude an optional recipe argument"
topic_id: core.startup.exclude-optional-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.exclude-optional-key.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/exclude-optional-key.js`

## Syntax

`key.optional(defaultValue).exclude()`

The group key defaults to `tools`. Exclude it from automatically generated constructors. Compare the first three flags on the `options` line.

## Example

```javascript
// Exclude an optional recipe argument.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Assign alternative names to the required name key.
	const a = c
		.anyString()
		.key('name')
		['alt(java.lang.String)']('title')
		// Exclude an optional recipe argument.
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
	// Exclude an optional recipe argument.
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

The required name and default-optional description remained available to automatic constructors. The optional group was excluded. The schema had one required argument and two constructor forms.
