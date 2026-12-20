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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/exclude-optional-key.js`

```javascript
// Exclude an optional recipe argument.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const a = c
		.anyString()
		.key('name')
		['alt(java.lang.String)']('title')
		// Exclude an optional recipe argument.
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
	// Exclude an optional recipe argument.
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

The optional group key made with `.optional('tools').exclude()` returned false from `includeInAutoConstructors()`. A required key stayed in the constructor even after `.exclude()` set its `excluded` flag. An optional key made with `defaultOptional()` also stayed in the constructors. The resulting schema had one required argument and two constructor forms. The key was included in automatic constructors before `exclude()` and excluded afterward. `allowEmpty()`, `alwaysWrite()`, `noBuilders()`, `defaultOptional()` and `exclude()` each returned the same key.
